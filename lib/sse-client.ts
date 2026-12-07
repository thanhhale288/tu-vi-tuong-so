/**
 * Bộ đọc SSE dùng chung cho các khu vực AI (InsightPanel, ChatPanel, trang Hợp bàn).
 *
 * Định dạng luồng từ backend:
 *   data: {"delta":{"text":"..."}}\n\n   ...   data: [DONE]\n\n
 * và (khi upstream đứt giữa chừng) data: {"error":"upstream-interrupted"}.
 */
import { UX_AI } from './i18n/vi-ux-ai';

export type AiFailureKind =
  | 'api-missing'     // 404: bản open-source không có API
  | 'not-configured'  // 503 ai-not-configured
  | 'rate-limited'    // 429
  | 'bad-request'     // 400: dữ liệu lá số không hợp lệ
  | 'generic';        // 502 / mạng / lỗi khác

export interface AiFailure {
  kind: AiFailureKind;
  /** Số giây chờ lấy từ header Retry-After (chỉ với 429). */
  retryAfterSec?: number;
}

export class AiRequestError extends Error {
  readonly failure: AiFailure;
  constructor(failure: AiFailure) {
    super(failure.kind);
    this.name = 'AiRequestError';
    this.failure = failure;
  }
}

/** Retry-After có thể là số giây hoặc ngày giờ HTTP. */
function parseRetryAfter(value: string | null | undefined): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, Math.ceil(seconds));
  const at = Date.parse(value);
  if (Number.isNaN(at)) return undefined;
  return Math.max(0, Math.ceil((at - Date.now()) / 1000));
}

/** Phân loại phản hồi HTTP không thành công theo mã trạng thái. */
export async function classifyAiFailure(res: Response): Promise<AiFailure> {
  switch (res.status) {
    case 404:
      return { kind: 'api-missing' };
    case 429:
      return { kind: 'rate-limited', retryAfterSec: parseRetryAfter(res.headers?.get('Retry-After')) };
    case 400:
      return { kind: 'bad-request' };
    case 503: {
      const body = await res.json().catch(() => null) as { error?: unknown } | null;
      return body?.error === 'ai-not-configured' ? { kind: 'not-configured' } : { kind: 'generic' };
    }
    default:
      return { kind: 'generic' };
  }
}

/** Ném AiRequestError nếu phản hồi lỗi / không có body; trả về body luồng nếu ổn. */
export async function assertAiResponse(res: Response): Promise<ReadableStream<Uint8Array>> {
  if (!res.ok) throw new AiRequestError(await classifyAiFailure(res));
  if (!res.body) throw new AiRequestError({ kind: 'generic' });
  return res.body;
}

/** Mọi lỗi không phải AiRequestError (mất mạng, ngắt luồng...) coi là lỗi chung. */
export function toAiFailure(e: unknown): AiFailure {
  return e instanceof AiRequestError ? e.failure : { kind: 'generic' };
}

/** Câu thông báo tiếng Việt cho từng loại lỗi; api-missing và generic do nơi gọi tuỳ biến. */
export function aiFailureMessage(
  failure: AiFailure,
  texts: { apiMissing: string; generic: string },
): string {
  switch (failure.kind) {
    case 'api-missing':
      return texts.apiMissing;
    case 'not-configured':
      return UX_AI.errors.notConfigured;
    case 'rate-limited':
      return UX_AI.errors.rateLimited(
        failure.retryAfterSec === undefined ? undefined : Math.max(1, Math.ceil(failure.retryAfterSec / 60)),
      );
    case 'bad-request':
      return UX_AI.errors.badRequest;
    default:
      return texts.generic;
  }
}

export interface AiStreamHandlers {
  /** Gọi mỗi khi có thêm chữ; nhận toàn bộ văn bản đã tích luỹ. */
  onText: (fullText: string) => void;
  /** Gọi khi backend báo upstream bị gián đoạn giữa chừng. */
  onInterrupted?: () => void;
}

export interface AiStreamResult {
  text: string;
  interrupted: boolean;
}

/**
 * Đọc luồng SSE, có bộ đệm dòng: phần dòng dở giữa các chunk được giữ lại,
 * xử lý cả \n lẫn \r\n, và flush decoder khi luồng kết thúc.
 */
export async function readAiStream(
  body: ReadableStream<Uint8Array>,
  handlers: AiStreamHandlers,
): Promise<AiStreamResult> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  let pending = '';
  let interrupted = false;
  let finished = false;

  const handleLine = (rawLine: string) => {
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
    if (!line.startsWith('data:')) return;
    const data = line.slice(5).trimStart();
    if (data === '[DONE]') {
      finished = true;
      return;
    }
    let parsed: { delta?: { text?: unknown }; error?: unknown } | null;
    try {
      parsed = JSON.parse(data);
    } catch {
      return; // dòng hỏng: bỏ qua
    }
    if (parsed?.error === 'upstream-interrupted') {
      interrupted = true;
      handlers.onInterrupted?.();
      return;
    }
    const delta = parsed?.delta?.text;
    if (typeof delta === 'string' && delta) {
      text += delta;
      handlers.onText(text);
    }
  };

  try {
    while (!finished) {
      const { done, value } = await reader.read();
      if (done) break;
      pending += decoder.decode(value, { stream: true });
      const lines = pending.split('\n');
      pending = lines.pop() ?? '';
      for (const line of lines) {
        handleLine(line);
        if (finished) break;
      }
    }
    if (!finished) {
      // Hết luồng: flush decoder và xử lý dòng cuối chưa có ký tự xuống dòng.
      pending += decoder.decode();
      if (pending) handleLine(pending);
    }
  } finally {
    if (finished) reader.cancel().catch(() => {});
    reader.releaseLock?.();
  }
  return { text, interrupted };
}
