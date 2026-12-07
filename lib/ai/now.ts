/**
 * Thời điểm hiện tại cho agent AI (tính phía máy chủ, không tin client).
 * Nhận `now` làm tham số để kiểm thử được; luôn quy về giờ Việt Nam (Asia/Ho_Chi_Minh, UTC+7, không có giờ mùa hè).
 */

import { Lunar, Solar } from 'lunar-javascript';
import { BRANCH_VI, STEM_VI } from '@/lib/i18n/vi';
import { getYearBranchIndex, getYearStemIndex } from '@/lib/ziwei/sihua';
import { ganzhiHan } from './chart-context';

export const AI_TIME_ZONE = 'Asia/Ho_Chi_Minh';
const VN_OFFSET_MS = 7 * 3600_000;

const WEEKDAY_VI = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'] as const;

/** 24 tiết khí: Hán (cả giản thể và phồn thể) → Hán Việt. */
const JIEQI_VI: Readonly<Record<string, string>> = {
  立春: 'Lập Xuân', 雨水: 'Vũ Thủy', 惊蛰: 'Kinh Trập', 驚蟄: 'Kinh Trập', 春分: 'Xuân Phân',
  清明: 'Thanh Minh', 谷雨: 'Cốc Vũ', 穀雨: 'Cốc Vũ', 立夏: 'Lập Hạ', 小满: 'Tiểu Mãn', 小滿: 'Tiểu Mãn',
  芒种: 'Mang Chủng', 芒種: 'Mang Chủng', 夏至: 'Hạ Chí', 小暑: 'Tiểu Thử', 大暑: 'Đại Thử',
  立秋: 'Lập Thu', 处暑: 'Xử Thử', 處暑: 'Xử Thử', 白露: 'Bạch Lộ', 秋分: 'Thu Phân',
  寒露: 'Hàn Lộ', 霜降: 'Sương Giáng', 立冬: 'Lập Đông', 小雪: 'Tiểu Tuyết', 大雪: 'Đại Tuyết',
  冬至: 'Đông Chí', 小寒: 'Tiểu Hàn', 大寒: 'Đại Hàn',
};

interface JieQiLike { getName(): string; getSolar(): { getYear(): number; getMonth(): number; getDay(): number } }
interface LunarLike {
  getYear(): number;
  getMonth(): number;
  getDay(): number;
  getMonthInGanZhi(): string;
  getDayInGanZhi(): string;
  getPrevJieQi(wholeDay?: boolean): JieQiLike | null;
  getNextJieQi(wholeDay?: boolean): JieQiLike | null;
}
interface SolarLike { getLunar(): LunarLike }
const SolarCtor = Solar as unknown as { fromYmdHms(y: number, m: number, d: number, h: number, mi: number, s: number): SolarLike };

export interface YmdDate { year: number; month: number; day: number }

export interface NowInfo {
  /** Ngày giờ theo giờ Việt Nam. */
  solar: YmdDate & { hour: number; minute: number };
  /** 0 = Chủ nhật ... 6 = Thứ bảy. */
  weekday: number;
  /** Chi của giờ hiện tại (0 = Tý ... 11 = Hợi); giờ Tý bắt đầu từ 23:00. */
  hourBranch: number;
  /** Năm âm lịch (số năm, đổi vào mùng 1 Tết) và can chi của năm đó. */
  lunarYear: number;
  yearStem: number;
  yearBranch: number;
  lunarMonth: number;
  isLeapMonth: boolean;
  lunarDay: number;
  /** Can chi tháng (theo tiết khí) và ngày, dạng Hán Việt. */
  monthGanzhi: string;
  dayGanzhi: string;
  prevJieQi?: { name: string; date: YmdDate };
  nextJieQi?: { name: string; date: YmdDate };
}

const pad2 = (n: number): string => String(n).padStart(2, '0');
export const formatDmy = (d: YmdDate): string => `${pad2(d.day)}/${pad2(d.month)}/${d.year}`;

/** Ngày giờ theo giờ Việt Nam từ một thời điểm tuyệt đối. */
export function toVietnamClock(now: Date): YmdDate & { hour: number; minute: number; weekday: number } {
  const t = now.getTime();
  if (!Number.isFinite(t)) throw new Error('invalid-now');
  const v = new Date(t + VN_OFFSET_MS);
  return {
    year: v.getUTCFullYear(),
    month: v.getUTCMonth() + 1,
    day: v.getUTCDate(),
    hour: v.getUTCHours(),
    minute: v.getUTCMinutes(),
    weekday: v.getUTCDay(),
  };
}

function jieQiInfo(j: JieQiLike | null): { name: string; date: YmdDate } | undefined {
  if (!j) return undefined;
  const name = JIEQI_VI[j.getName()];
  if (!name) return undefined;
  const s = j.getSolar();
  return { name, date: { year: s.getYear(), month: s.getMonth(), day: s.getDay() } };
}

export function getNowInfo(now: Date): NowInfo {
  const c = toVietnamClock(now);
  const lunar = SolarCtor.fromYmdHms(c.year, c.month, c.day, c.hour, c.minute, 0).getLunar();
  const lunarYear = lunar.getYear();
  const lm = lunar.getMonth();
  return {
    solar: { year: c.year, month: c.month, day: c.day, hour: c.hour, minute: c.minute },
    weekday: c.weekday,
    hourBranch: Math.floor(((c.hour + 1) % 24) / 2),
    lunarYear,
    yearStem: getYearStemIndex(lunarYear),
    yearBranch: getYearBranchIndex(lunarYear),
    lunarMonth: Math.abs(lm),
    isLeapMonth: lm < 0,
    lunarDay: lunar.getDay(),
    monthGanzhi: ganzhiHan(lunar.getMonthInGanZhi()),
    dayGanzhi: ganzhiHan(lunar.getDayInGanZhi()),
    prevJieQi: jieQiInfo(lunar.getPrevJieQi(true)),
    nextJieQi: jieQiInfo(lunar.getNextJieQi(true)),
  };
}

/** Khoảng dương lịch của một năm âm lịch (từ mùng 1 Tết đến hết ngày trước Tết năm sau); null nếu ngoài bảng lịch. */
export function lunarYearSpan(lunarYear: number): { start: YmdDate; end: YmdDate } | null {
  if (!Number.isInteger(lunarYear) || lunarYear < 1900 || lunarYear > 2099) return null;
  try {
    const a = Lunar.fromYmd(lunarYear, 1, 1).getSolar();
    const b = Lunar.fromYmd(lunarYear + 1, 1, 1).getSolar();
    const start = { year: a.getYear(), month: a.getMonth(), day: a.getDay() };
    const next = Date.UTC(b.getYear(), b.getMonth() - 1, b.getDay()) - 86400_000;
    const e = new Date(next);
    const end = { year: e.getUTCFullYear(), month: e.getUTCMonth() + 1, day: e.getUTCDate() };
    return { start, end };
  } catch {
    return null;
  }
}

/** Khối "### Thời điểm hiện tại" (đặt trong thẻ dữ liệu <thoi_diem>). */
export function describeNow(now: Date): string {
  const n = getNowInfo(now);
  const s = n.solar;
  const yearGz = `${STEM_VI[n.yearStem]} ${BRANCH_VI[n.yearBranch]}`;
  const lines = [
    'Múi giờ: Việt Nam (UTC+7). Dữ liệu do máy chủ tính, đúng tại lúc trả lời.',
    `Dương lịch: ${WEEKDAY_VI[n.weekday]}, ngày ${formatDmy(s)}, lúc ${pad2(s.hour)}:${pad2(s.minute)} (giờ ${BRANCH_VI[n.hourBranch]}).`,
    `Âm lịch: ngày ${n.lunarDay} tháng ${n.lunarMonth}${n.isLeapMonth ? ' nhuận' : ''} năm ${yearGz} (năm âm lịch ${n.lunarYear}).`,
    `Can chi: năm ${yearGz}, tháng ${n.monthGanzhi} (tháng theo tiết khí), ngày ${n.dayGanzhi}.`,
  ];
  if (n.prevJieQi || n.nextJieQi) {
    const parts = [
      n.prevJieQi ? `gần nhất đã qua: ${n.prevJieQi.name} (${formatDmy(n.prevJieQi.date)})` : '',
      n.nextJieQi ? `kế tiếp: ${n.nextJieQi.name} (${formatDmy(n.nextJieQi.date)})` : '',
    ].filter(Boolean);
    lines.push(`Tiết khí: ${parts.join('; ')}.`);
  }
  const span = lunarYearSpan(n.lunarYear);
  const spanText = span ? `, từ ${formatDmy(span.start)} đến ${formatDmy(span.end)}` : '';
  lines.push(
    `Năm âm lịch hiện tại (dùng cho lưu niên): ${yearGz}${spanText}. Lưu niên đổi năm vào mùng 1 Tết âm lịch, không phải ngày 01/01 dương lịch.`,
  );
  if (n.lunarYear !== s.year) {
    lines.push(
      `Lưu ý: năm dương lịch hiện tại là ${s.year} nhưng chưa tới (hoặc đã qua) Tết nên vẫn tính là năm âm lịch ${yearGz} (${n.lunarYear}).`,
    );
  }
  return `### Thời điểm hiện tại\n<thoi_diem>\n${lines.join('\n')}\n</thoi_diem>`;
}
