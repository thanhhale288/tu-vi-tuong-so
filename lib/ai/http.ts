/**
 * Phần dùng chung của các route AI: rate limit, đọc body JSON, dựng system prompt an toàn.
 */

import { DEFAULT_RATE_LIMIT, checkRateLimit, clientIp } from './rate-limit';

/** Body JSON tối đa (ký tự). Lá số thật chỉ vài chục KB. */
export const MAX_BODY_CHARS = 300_000;
/** System prompt tối đa (ký tự). */
export const MAX_SYSTEM_CHARS = 60_000;

/** Trả 429 nếu IP đã vượt giới hạn của route, ngược lại null. */
export function rateLimitResponse(req: Request, route: string): Response | null {
  const r = checkRateLimit(`${route}:${clientIp(req)}`, DEFAULT_RATE_LIMIT);
  if (r.ok) return null;
  return Response.json(
    { error: 'rate-limited' },
    { status: 429, headers: { 'Retry-After': String(r.retryAfter) } },
  );
}

/** Đọc body JSON và bảo đảm là object thường (không null, mảng, số, chuỗi). */
export async function readJsonObject(req: Request): Promise<Record<string, unknown> | Response> {
  const declared = Number(req.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_BODY_CHARS * 4) {
    return Response.json({ error: 'payload-too-large' }, { status: 413 });
  }
  let text: string;
  try {
    text = await req.text();
  } catch {
    return Response.json({ error: 'invalid-json' }, { status: 400 });
  }
  if (text.length > MAX_BODY_CHARS) return Response.json({ error: 'payload-too-large' }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: 'invalid-json' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ error: 'invalid-body' }, { status: 400 });
  }
  return body as Record<string, unknown>;
}

/**
 * Dựng system prompt trong try/catch (dữ liệu lạ không được làm route sập 500) và giới hạn độ dài.
 * - build ném lỗi → 400 invalid-chart
 * - quá dài → 400 chart-too-large
 */
export function buildSystemSafely(build: () => string): string | Response {
  let system: string;
  try {
    system = build();
  } catch {
    return Response.json({ error: 'invalid-chart' }, { status: 400 });
  }
  if (system.length > MAX_SYSTEM_CHARS) {
    return Response.json({ error: 'chart-too-large' }, { status: 400 });
  }
  return system;
}
