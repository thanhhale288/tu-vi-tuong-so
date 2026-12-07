import { getProvider } from '@/lib/ai/provider';
import { streamChatCompletion } from '@/lib/ai/sse';
import { buildHemingSystem } from '@/lib/ai/prompts/heming';
import { isChart } from '@/lib/ai/validate';
import { buildSystemSafely, rateLimitResponse, readJsonObject } from '@/lib/ai/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
/** Luận hợp mệnh stream có thể kéo dài; nền tảng nào dùng giá trị này sẽ không cắt sớm. */
export const maxDuration = 120;

const MAX_QUESTION_CHARS = 1000;
const DEFAULT_QUESTION = 'Hãy luận hợp mệnh cho hai lá số trên theo cấu trúc mặc định.';

export async function POST(req: Request) {
  const limited = rateLimitResponse(req, 'heming');
  if (limited) return limited;

  const body = await readJsonObject(req);
  if (body instanceof Response) return body;
  if (!isChart(body.chartA) || !isChart(body.chartB)) {
    return Response.json({ error: 'invalid-chart' }, { status: 400 });
  }
  const question = typeof body.question === 'string' ? body.question.trim().slice(0, MAX_QUESTION_CHARS) : '';

  const { chartA, chartB } = body;
  const system = buildSystemSafely(() => buildHemingSystem(chartA, chartB, new Date()));
  if (system instanceof Response) return system;

  // streamChatCompletion tự trả 503 (ai-not-configured) hoặc 502 (upstream-failed) khi cần.
  return streamChatCompletion({
    provider: getProvider(),
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: question || DEFAULT_QUESTION },
    ],
    signal: req.signal,
  });
}
