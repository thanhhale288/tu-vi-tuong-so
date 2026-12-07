/**
 * Làm sạch dữ liệu do client gửi lên trước khi đưa vào prompt (chống chèn chỉ thị).
 */

/** Ký tự điều khiển (C0, DEL, C1 gồm U+0085), ngắt dòng/đoạn Unicode, ký tự định hướng/độ rộng bằng không, và '#', '<', '>'. */
// eslint-disable-next-line no-control-regex
const UNSAFE_CHARS = /[\u{0}-\u{1f}\u{7f}-\u{9f}\u{2028}\u{2029}\u{200b}-\u{200f}\u{202a}-\u{202e}\u{2060}-\u{2069}\u{feff}#<>]+/gu;

/** Làm sạch chuỗi từ client: thay ký tự nguy hiểm bằng khoảng trắng, gộp khoảng trắng, cắt theo ký tự (không tách cặp thay thế). */
export function clean(v: unknown, max = 40): string {
  const s = (typeof v === 'string' ? v : v == null ? '' : String(v))
    .replace(UNSAFE_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return s.length > max ? Array.from(s).slice(0, max).join('').trim() : s;
}

/** Tra bảng bằng khóa của client mà không chạm tới prototype (constructor, __proto__, toString...). */
export function lookup<T>(table: Readonly<Record<string, T>>, key: unknown): T | undefined {
  return typeof key === 'string' && Object.hasOwn(table, key) ? table[key] : undefined;
}
