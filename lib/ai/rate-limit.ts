/**
 * Giới hạn tốc độ đơn giản theo IP, cửa sổ trượt, lưu trong bộ nhớ tiến trình.
 *
 * LƯU Ý: chỉ có hiệu lực trong MỘT instance (mỗi instance/worker có bộ đếm riêng, khởi động lại
 * thì đếm lại từ đầu). Muốn giới hạn chặt khi chạy nhiều instance cần kho dùng chung (Redis...)
 * hoặc giới hạn ở tầng proxy/CDN. Đây chỉ là lớp chặn lạm dụng cơ bản.
 */

export interface RateLimitOptions {
  /** Số yêu cầu tối đa trong một cửa sổ. */
  limit: number;
  /** Độ dài cửa sổ (ms). */
  windowMs: number;
}

export interface RateLimitResult {
  ok: boolean;
  /** Số giây nên chờ trước khi thử lại (0 khi ok). */
  retryAfter: number;
}

export const DEFAULT_RATE_LIMIT: RateLimitOptions = { limit: 20, windowMs: 10 * 60 * 1000 };

/** Số khóa tối đa giữ trong bộ nhớ; vượt thì dọn mục hết hạn rồi bỏ mục cũ nhất. */
const MAX_KEYS = 10_000;

const hits = new Map<string, number[]>();

function prune(now: number, windowMs: number) {
  for (const [k, ts] of hits) {
    if (ts.length === 0 || ts[ts.length - 1] <= now - windowMs) hits.delete(k);
  }
  // Vẫn còn quá nhiều (nhiều IP đang hoạt động): bỏ các khóa cũ nhất theo thứ tự chèn.
  for (const k of hits.keys()) {
    if (hits.size <= MAX_KEYS) break;
    hits.delete(k);
  }
}

/** Ghi nhận một yêu cầu cho `key`; trả ok=false (kèm retryAfter) khi đã vượt giới hạn. */
export function checkRateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions = DEFAULT_RATE_LIMIT,
  now: number = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;
  const ts = (hits.get(key) ?? []).filter(t => t > cutoff);
  if (ts.length >= limit) {
    hits.delete(key);
    hits.set(key, ts); // đưa lên cuối thứ tự chèn (LRU thô)
    return { ok: false, retryAfter: Math.max(1, Math.ceil((ts[0] + windowMs - now) / 1000)) };
  }
  ts.push(now);
  hits.delete(key);
  hits.set(key, ts);
  if (hits.size > MAX_KEYS) prune(now, windowMs);
  return { ok: true, retryAfter: 0 };
}

/** Chỉ dùng trong kiểm thử. */
export function resetRateLimit() {
  hits.clear();
}

/**
 * IP client từ header proxy. Mặc định lấy phần tử ĐẦU của x-forwarded-for (rồi x-real-ip).
 * Phần tử đầu do client tự khai nên có thể giả mạo; nếu đứng sau proxy tin cậy, đặt biến môi trường
 * AI_TRUSTED_PROXY_HOPS=N để lấy phần tử thứ N tính từ bên phải (do proxy của bạn thêm vào).
 */
export function clientIp(req: Request): string {
  const hops = Number(process.env.AI_TRUSTED_PROXY_HOPS);
  const xff = (req.headers.get('x-forwarded-for') ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  let ip: string | undefined;
  if (xff.length) {
    ip = Number.isInteger(hops) && hops > 0 ? xff[Math.max(0, xff.length - hops)] : xff[0];
  }
  ip ??= req.headers.get('x-real-ip')?.trim();
  return (ip || 'unknown').slice(0, 64);
}
