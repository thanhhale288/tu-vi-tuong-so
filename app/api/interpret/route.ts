import { getProvider } from '@/lib/ai/provider';
import { streamChatCompletion } from '@/lib/ai/sse';
import { buildInterpretSystem } from '@/lib/ai/prompts/interpret';
import { isChart } from '@/lib/ai/validate';
import { parseFocus } from '@/lib/ai/van-han';
import { buildSystemSafely, rateLimitResponse, readJsonObject } from '@/lib/ai/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
/** Luận giải stream có thể kéo dài; nền tảng nào dùng giá trị này sẽ không cắt sớm. */
export const maxDuration = 120;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const MAX_MESSAGES = 30;
const MAX_CONTENT_CHARS = 6000;
/** Tổng ký tự lịch sử gửi đi (giảm rủi ro many-shot và chi phí); tin cũ nhất bị bỏ trước. */
const MAX_TOTAL_CHARS = 30_000;

function sanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const all: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    if (!m || typeof m !== 'object') return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null;
    all.push({ role, content: content.slice(0, MAX_CONTENT_CHARS) });
  }
  if (all[all.length - 1].role !== 'user') return null;

  // Giữ các tin mới nhất trong ngân sách ký tự (tin cuối luôn được giữ).
  const kept: ChatMessage[] = [];
  let total = 0;
  for (let i = all.length - 1; i >= 0; i--) {
    total += all[i].content.length;
    if (kept.length > 0 && total > MAX_TOTAL_CHARS) break;
    kept.unshift(all[i]);
  }
  while (kept.length > 1 && kept[0].role !== 'user') kept.shift();
  return kept;
}

export async function POST(req: Request) {
  const limited = rateLimitResponse(req, 'interpret');
  if (limited) return limited;

  const body = await readJsonObject(req);
  if (body instanceof Response) return body;
  if (!isChart(body.chart)) return Response.json({ error: 'invalid-chart' }, { status: 400 });
  const messages = sanitizeMessages(body.messages);
  if (!messages) return Response.json({ error: 'invalid-messages' }, { status: 400 });

  const chart = body.chart;
  // focus chỉ là gợi ý từ client: sai kiểu thì bỏ qua, không trả 400. Thời gian luôn lấy ở máy chủ.
  const focus = parseFocus(body.focus);
  const lastUserMessage = messages[messages.length - 1].content;
  const system = buildSystemSafely(() => buildInterpretSystem(chart, new Date(), { lastUserMessage, focus }));
  if (system instanceof Response) return system;

  // streamChatCompletion tự trả 503 (ai-not-configured) hoặc 502 (upstream-failed) khi cần.
  return streamChatCompletion({
    provider: getProvider(),
    messages: [{ role: 'system', content: system }, ...messages],
    signal: req.signal,
  });
}
