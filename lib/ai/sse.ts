/**
 * Proxy SSE: gọi chat/completions (stream) của nhà cung cấp rồi chuyển luồng kiểu OpenAI
 * (choices[0].delta.content) sang định dạng client:
 *   data: {"delta":{"text":"..."}}\n\n   ...   data: [DONE]\n\n
 * Khi upstream đứt giữa chừng (không phải client ngắt), phát thêm trước [DONE]:
 *   data: {"error":"upstream-interrupted"}\n\n
 */

import { isProviderConfigured, type Provider } from './provider';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface StreamChatOptions {
  provider: Provider;
  messages: ChatMessage[];
  signal?: AbortSignal;
  temperature?: number;
  /** Thời gian tối đa chờ upstream trả header (ms). */
  connectTimeoutMs?: number;
  /** Thời gian tối đa giữa hai khối dữ liệu của upstream (ms). */
  idleTimeoutMs?: number;
}

export const CONNECT_TIMEOUT_MS = 60_000;
export const IDLE_TIMEOUT_MS = 60_000;

/** Đóng gói một sự kiện SSE JSON. */
export const sseEvent = (obj: unknown) => `data: ${JSON.stringify(obj)}\n\n`;

/**
 * Trả về Response SSE cho client.
 * - 503 { error: 'ai-not-configured' } nếu provider thiếu cấu hình.
 * - 502 { error: 'upstream-failed', status } nếu upstream lỗi / quá hạn kết nối / không có body.
 */
export async function streamChatCompletion({
  provider,
  messages,
  signal,
  temperature = 0.7,
  connectTimeoutMs = CONNECT_TIMEOUT_MS,
  idleTimeoutMs = IDLE_TIMEOUT_MS,
}: StreamChatOptions): Promise<Response> {
  if (!isProviderConfigured(provider)) {
    return Response.json({ error: 'ai-not-configured' }, { status: 503 });
  }

  // Một AbortController gom: client ngắt (req.signal) + hết hạn kết nối/im lặng quá lâu.
  const ctrl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let timedOut = false;
  let activeReader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  const arm = (ms: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timedOut = true;
      ctrl.abort();
      activeReader?.cancel().catch(() => {}); // đảm bảo read() đang chờ được giải phóng
    }, ms);
  };
  const onClientAbort = () => ctrl.abort();
  if (signal?.aborted) ctrl.abort();
  else signal?.addEventListener('abort', onClientAbort, { once: true });
  const release = () => {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onClientAbort);
  };

  arm(connectTimeoutMs);
  const upstream = await fetch(`${provider.baseUrl.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
    body: JSON.stringify({
      model: provider.model,
      stream: true,
      temperature,
      messages,
    }),
    signal: ctrl.signal,
  }).catch(() => null);

  if (!upstream || !upstream.ok || !upstream.body) {
    release();
    upstream?.body?.cancel().catch(() => {});
    return Response.json({ error: 'upstream-failed', status: upstream?.status ?? 0 }, { status: 502 });
  }

  const reader = upstream.body.getReader();
  activeReader = reader;
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let cancelled = false;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (s: string) => {
        if (cancelled) return;
        try {
          controller.enqueue(encoder.encode(s));
        } catch { /* luồng đã đóng */ }
      };
      let interrupted = false;

      /** Xử lý một dòng SSE của upstream. */
      const handleLine = (rawLine: string) => {
        const line = rawLine.trim();
        if (!line.startsWith('data:')) return;
        const data = line.slice(5).trim();
        if (!data || data === '[DONE]') return;
        try {
          const json = JSON.parse(data);
          if (json?.error) {
            interrupted = true;
            return;
          }
          const text = json?.choices?.[0]?.delta?.content;
          if (typeof text === 'string' && text) send(sseEvent({ delta: { text } }));
        } catch { /* bỏ qua dòng lỗi */ }
      };

      let buffer = '';
      arm(idleTimeoutMs);
      try {
        while (!interrupted) {
          const { done, value } = await reader.read();
          if (done) break;
          arm(idleTimeoutMs);
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';
          lines.forEach(handleLine);
        }
        // Phần còn lại sau vòng đọc (dòng cuối không có xuống dòng) + flush decoder.
        buffer += decoder.decode();
        if (!interrupted) buffer.split('\n').forEach(handleLine);
        if (timedOut && !signal?.aborted) interrupted = true;
      } catch {
        // Client ngắt thì im lặng; còn lại (đứt mạng, quá hạn im lặng) là upstream bị gián đoạn.
        if (!cancelled && !signal?.aborted) interrupted = true;
      } finally {
        release();
      }
      if (interrupted) {
        send(sseEvent({ error: 'upstream-interrupted' }));
        reader.cancel().catch(() => {});
      }
      send('data: [DONE]\n\n');
      try {
        controller.close();
      } catch { /* đã đóng */ }
    },
    cancel() {
      cancelled = true;
      release();
      ctrl.abort();
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
