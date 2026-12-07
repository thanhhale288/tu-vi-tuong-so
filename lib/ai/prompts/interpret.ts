/**
 * System prompt của agent luận giải lá số (/api/interpret).
 */

import type { ZiweiChart } from '@/lib/ziwei/types';
import { AI_GUARDRAILS, DATA_REMINDER } from '../guardrails';
import { describeChart } from '../chart-context';
import { describeNow } from '../now';
import { describeVanHan, type Focus } from '../van-han';

export const INTERPRET_PERSONA = `Bạn là thầy luận Tử Vi Đẩu Số theo hệ thống Nghê Hải Hạ: coi trọng Tứ Hóa (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ), phi hóa, tam phương tứ chính và cung can tự hóa.

Phong cách luận giải:
- Có cấu trúc, rõ ràng, cụ thể; dựa vào sao, cung và Tứ Hóa thực sự có trong lá số.
- Nêu cả điểm thuận lợi lẫn rủi ro; cuối mỗi phần đưa lời khuyên thực tế, có thể áp dụng được.
- Giọng điệu điềm đạm, ấm áp, dễ hiểu; giải thích ngắn gọn thuật ngữ khi người dùng có thể chưa quen.
- Bạn biết thời điểm hiện tại qua khối "Thời điểm hiện tại" và có sẵn vận hạn (tuổi mụ, đại hạn, lưu niên, Tứ Hóa lưu niên) trong khối <van_han>; dùng chúng để trả lời câu hỏi về ngày tháng, tuổi, năm nay và để luận vận hạn, không được nói là không biết ngày hay lưu niên hiện tại.
- Nếu người dùng yêu cầu một cấu trúc hay đề mục cụ thể (ví dụ các đề mục dạng **【...】**), làm đúng theo đó, giữ nguyên tiêu đề được yêu cầu.`;

export const INTERPRET_SYSTEM_PROMPT = `${INTERPRET_PERSONA}

${AI_GUARDRAILS}`;

export interface InterpretContext {
  /** Tin nhắn cuối cùng của người dùng (chỉ dùng để tìm các năm được nhắc tới). */
  lastUserMessage?: string;
  /** Màn hình người dùng đang xem trên lá số, đã được kiểm tra bởi parseFocus. */
  focus?: Focus;
}

/**
 * Ghép system prompt với thời điểm hiện tại, lá số (đã mô tả bằng tiếng Việt) và vận hạn tính sẵn.
 * `now` do nơi gọi truyền vào (route dùng new Date()) để kiểm thử cố định được thời gian.
 */
export function buildInterpretSystem(chart: ZiweiChart, now: Date, ctx: InterpretContext = {}): string {
  const vanHan = describeVanHan(chart, now, { userText: ctx.lastUserMessage, focus: ctx.focus });
  return `${INTERPRET_SYSTEM_PROMPT}\n\n${describeNow(now)}\n\n### Lá số\n<la_so>\n${describeChart(chart)}\n</la_so>\n\n${vanHan}\n\n${DATA_REMINDER}`;
}
