/**
 * Vận hạn tính sẵn cho agent AI: tuổi mụ, đại hạn, lưu niên (theo NĂM ÂM LỊCH, đổi năm ở Tết) tại thời điểm hiện tại
 * và tại các năm người dùng nhắc tới. Mọi giá trị đi qua lookup/clean như chart-context; không dùng chart.currentAge
 * (do client tính lúc xếp lá số nên có thể đã cũ).
 */

import type { Palace, SiHua, ZiweiChart } from '@/lib/ziwei/types';
import { PALACE_NAMES_ORDER } from '@/lib/ziwei/constants';
import {
  CHILDHOOD_DAXIAN_INDEX,
  getChildhoodDaXianPalace,
  getDaXianIndexForYear,
  isChildhoodYear,
} from '@/lib/ziwei/yunxian-context';
import { getDaXianSiHua, getLiuNianSiHua, getYearBranchIndex, getYearStemIndex } from '@/lib/ziwei/sihua';
import { BRANCH_VI, SIHUA_FULL_VI, STEM_VI } from '@/lib/i18n/vi';
import { lookup } from './sanitize';
import { branchName, palaceShortVi, stemName, starName } from './chart-context';
import { formatDmy, getNowInfo, lunarYearSpan } from './now';

export type FocusView = 'mingpan' | 'daxian' | 'liunian';

/** Màn hình người dùng đang xem trên lá số (do client báo; chỉ là gợi ý, đã được kiểm tra). */
export interface Focus {
  view: FocusView;
  year?: number;
}

export const MAX_YEARS = 5;
export const YEAR_MIN = 1900;
export const YEAR_MAX = 2100;
/** Số năm tối đa sau năm sinh âm lịch mà ta còn cấp dữ liệu. */
export const MAX_LIFE_YEARS = 120;

const FOCUS_VIEWS: readonly string[] = ['mingpan', 'daxian', 'liunian'];
const SIHUA_ORDER: readonly SiHua[] = ['禄', '权', '科', '忌'];
/** Cung quan trọng (Mệnh, Phu thê, Tài bạch, Tật ách, Quan lộc) được kèm chính tinh trong phần lưu niên. */
const KEY_PALACE_INDEXES = new Set([0, 2, 4, 5, 8]);

/** Kiểm tra focus từ client; sai kiểu thì bỏ (undefined), năm sai thì chỉ bỏ năm. */
export function parseFocus(raw: unknown): Focus | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const { view, year } = raw as Record<string, unknown>;
  if (typeof view !== 'string' || !FOCUS_VIEWS.includes(view)) return undefined;
  const focus: Focus = { view: view as FocusView };
  if (typeof year === 'number' && Number.isInteger(year) && year >= YEAR_MIN && year <= YEAR_MAX) focus.year = year;
  return focus;
}

const REL_NOW = /năm nay|năm hiện tại/;
const REL_NEXT = /năm sau|năm tới|sang năm|năm kế tiếp|năm tiếp theo/;
const REL_PREV = /năm ngoái|năm trước|năm vừa rồi|năm qua/;

/**
 * Trích các năm người dùng nhắc tới: số 4 chữ số trong 1900-2100 và cụm "năm nay", "năm sau/năm tới", "năm ngoái/năm trước"
 * (tính theo năm âm lịch hiện tại). Chỉ đọc chữ số và cụm cố định nên không mang chỉ thị vào prompt.
 */
export function extractYearMentions(text: string, currentLunarYear: number): { explicit: number[]; relative: number[] } {
  const t = (typeof text === 'string' ? text : '').normalize('NFC').toLowerCase();
  const explicit: number[] = [];
  for (const m of t.matchAll(/(?<!\d)(\d{4})(?!\d)/g)) {
    const y = Number(m[1]);
    if (y >= YEAR_MIN && y <= YEAR_MAX && !explicit.includes(y)) explicit.push(y);
  }
  const relative: number[] = [];
  if (REL_NOW.test(t)) relative.push(currentLunarYear);
  if (REL_NEXT.test(t)) relative.push(currentLunarYear + 1);
  if (REL_PREV.test(t)) relative.push(currentLunarYear - 1);
  return { explicit, relative };
}

export interface YearSelection {
  /** Các năm sẽ có khối dữ liệu, sắp tăng dần (tối đa MAX_YEARS). */
  years: number[];
  /** Năm được yêu cầu nhưng không có dữ liệu, kèm lý do. */
  unavailable: Array<{ year: number; reason: 'out-of-life' | 'over-limit' }>;
}

/**
 * Chọn tối đa MAX_YEARS năm, ưu tiên: năm hiện tại, năm người dùng nêu (số rõ ràng, "năm sau"...), năm đang chọn trên lá số,
 * rồi năm kế tiếp. Chỉ giữ năm trong đời người của lá số (năm sinh âm lịch đến +120).
 */
export function selectYears(
  birthLunarYear: number,
  currentLunarYear: number,
  userText: string,
  focus?: Focus,
): YearSelection {
  const { explicit, relative } = extractYearMentions(userText, currentLunarYear);
  const requested = [...explicit, ...relative, ...(focus?.year !== undefined ? [focus.year] : [])];
  const ordered = [currentLunarYear, ...requested, currentLunarYear + 1];
  const inLife = (y: number) => y >= birthLunarYear && y <= birthLunarYear + MAX_LIFE_YEARS;
  const years: number[] = [];
  const unavailable: YearSelection['unavailable'] = [];
  const seen = new Set<number>();
  for (const y of ordered) {
    if (seen.has(y)) continue;
    seen.add(y);
    if (!inLife(y)) {
      if (requested.includes(y)) unavailable.push({ year: y, reason: 'out-of-life' });
    } else if (years.length < MAX_YEARS) {
      years.push(y);
    } else if (requested.includes(y)) {
      unavailable.push({ year: y, reason: 'over-limit' });
    }
  }
  return { years: years.sort((a, b) => a - b), unavailable };
}

// ─── Mô tả từng thành phần ────────────────────────────────────────────────

const palaceAt = (chart: ZiweiChart, branch: number): Palace | undefined =>
  chart.palaces.find(p => p.branch === ((branch % 12) + 12) % 12);

const ganzhiOfYear = (y: number): string => `${STEM_VI[getYearStemIndex(y)]} ${BRANCH_VI[getYearBranchIndex(y)]}`;

function majorsText(p: Palace): string {
  const mains = p.stars.filter(s => s.type === 'major').map(s => starName(s.name));
  if (mains.length) return mains.join(', ');
  const borrowed = (p.borrowedStars ?? []).map(starName);
  return borrowed.length ? `vô chính diệu, mượn đối cung: ${borrowed.join(', ')}` : 'vô chính diệu';
}

/** Tên cung vận hạn (Mệnh, Huynh đệ...) của cung gốc `p` khi cung Mệnh của hạn đặt tại `baseBranch`. */
function flowPalaceName(baseBranch: number, p: Palace): string {
  const k = (((baseBranch - p.branch) % 12) + 12) % 12;
  return palaceShortVi(PALACE_NAMES_ORDER[k]);
}

/** "Thiên Đồng Hóa Lộc (tại cung gốc Phụ mẫu, Dần; trùng lưu Phu thê)" cho từng sao trong bảng tứ hóa Hán. */
function describeTransforms(
  chart: ZiweiChart,
  transforms: Record<SiHua, string>,
  baseBranch: number,
  flowLabel: string,
): string {
  return SIHUA_ORDER.map(k => {
    const han = transforms[k];
    const hua = lookup(SIHUA_FULL_VI, '化' + k) ?? '';
    const star = starName(han);
    const p = chart.palaces.find(q => q.stars.some(s => s.name === han));
    if (!p) return `${star} ${hua} (không thấy sao này trong lá số)`;
    return `${star} ${hua} (tại cung gốc ${palaceShortVi(p.name)}, ${branchName(p.branch)}; trùng ${flowLabel} ${flowPalaceName(baseBranch, p)})`;
  }).join('; ');
}

function describeDaXian(chart: ZiweiChart, year: number): string {
  const idx = getDaXianIndexForYear(chart, year);
  const dx = idx >= 0 ? chart.daXians[idx] : undefined;
  if (dx) {
    const palace = typeof dx.palaceBranch === 'number' ? palaceAt(chart, dx.palaceBranch) : undefined;
    const where = palace ? ` (${branchName(palace.branch)}, cung can ${stemName(palace.stem)})` : '';
    const head = `đại hạn ${dx.startAge}-${dx.endAge} tuổi, đóng tại cung gốc ${palaceShortVi(dx.palaceName)}${where}`;
    const sh = palace ? getDaXianSiHua(chart, idx) : null;
    return sh && palace
      ? `${head}. Tứ Hóa đại hạn (theo can cung ${stemName(palace.stem)}): ${describeTransforms(chart, sh.transforms, palace.branch, 'đại hạn')}`
      : head;
  }
  if (isChildhoodYear(chart, year)) {
    const first = chart.daXians[0]?.startAge;
    const palace = getChildhoodDaXianPalace(chart, year);
    const head = `giai đoạn đồng hạn (tuổi 1-${first - 1}), chưa vào đại hạn đầu tiên`;
    const sh = palace ? getDaXianSiHua(chart, CHILDHOOD_DAXIAN_INDEX, year) : null;
    return sh && palace
      ? `${head}; đại mệnh đồng hạn tại cung gốc ${palaceShortVi(palace.name)} (${branchName(palace.branch)}, cung can ${stemName(palace.stem)}). Tứ Hóa theo can cung đó: ${describeTransforms(chart, sh.transforms, palace.branch, 'đại hạn')}`
      : head;
  }
  return 'chưa có đại hạn nào trong dữ liệu cho tuổi này';
}

/** Khối dữ liệu của một năm âm lịch. `brief` bỏ danh sách mười hai cung lưu niên (dùng cho hợp mệnh). */
function describeYear(chart: ZiweiChart, year: number, tags: string[], brief: boolean): string {
  const birthYear = Math.trunc(chart.lunarInfo.lunarYear);
  const age = year - birthYear + 1;
  const yb = getYearBranchIndex(year);
  const span = lunarYearSpan(year);
  const spanText = span ? `, từ ${formatDmy(span.start)} đến ${formatDmy(span.end)}` : '';
  const tagText = tags.length ? ` — ${tags.join(', ')}` : '';
  const lines = [
    `Năm ${ganzhiOfYear(year)} (năm âm lịch ${year}${spanText}), tuổi mụ ${age}${tagText}`,
    `- Đại hạn: ${describeDaXian(chart, year)}.`,
  ];

  const mingPalace = palaceAt(chart, yb);
  const mingText = mingPalace ? `${palaceShortVi(mingPalace.name)} (chính tinh: ${majorsText(mingPalace)})` : '?';
  lines.push(`- Lưu niên: can chi ${ganzhiOfYear(year)}; cung lưu Mệnh đặt tại ${BRANCH_VI[yb]}, trùng cung gốc ${mingText}.`);
  const liu = getLiuNianSiHua(year);
  lines.push(`- Tứ Hóa lưu niên (can ${STEM_VI[liu.stemIndex]}): ${describeTransforms(chart, liu.transforms, yb, 'lưu')}.`);

  if (!brief) {
    const flow = PALACE_NAMES_ORDER.map((name, k) => {
      const p = palaceAt(chart, yb - k);
      if (!p) return `lưu ${palaceShortVi(name)} → ?`;
      const base = `lưu ${palaceShortVi(name)} (${BRANCH_VI[p.branch]}) → cung gốc ${palaceShortVi(p.name)}`;
      return KEY_PALACE_INDEXES.has(k) ? `${base} [chính tinh: ${majorsText(p)}]` : base;
    });
    lines.push(`- Mười hai cung lưu niên chồng lên cung gốc: ${flow.join('; ')}.`);
  }
  return lines.join('\n');
}

function currentAgeLine(chart: ZiweiChart, lunarYear: number, yearGz: string): string {
  const birthYear = Math.trunc(chart.lunarInfo.lunarYear);
  const birthGz = `${stemName(chart.lunarInfo.yearStem)} ${branchName(chart.lunarInfo.yearBranch)}`;
  const age = lunarYear - birthYear + 1;
  return `Tuổi mụ hiện tại: ${age} (tính theo năm âm lịch: năm hiện tại ${yearGz} ${lunarYear} trừ năm sinh ${birthGz} ${birthYear}, cộng 1).`;
}

export interface VanHanOptions {
  /** Tin nhắn cuối cùng của người dùng, chỉ dùng để tìm các năm được nhắc tới. */
  userText?: string;
  focus?: Focus;
}

/** Khối "### Vận hạn" (thẻ <van_han>) cho agent luận giải. */
export function describeVanHan(chart: ZiweiChart, now: Date, opts: VanHanOptions = {}): string {
  const n = getNowInfo(now);
  const yearGz = `${STEM_VI[n.yearStem]} ${BRANCH_VI[n.yearBranch]}`;
  const birthYear = Math.trunc(chart.lunarInfo.lunarYear);
  const lines: string[] = [
    'Các năm dưới đây tính theo năm âm lịch (đổi năm ở Tết): can chi, đại hạn, lưu niên và Tứ Hóa lưu niên đều đã được tính sẵn từ lá số; dùng đúng các số liệu này, không tự suy lại.',
    currentAgeLine(chart, n.lunarYear, yearGz),
  ];

  const focus = opts.focus;
  if (focus?.view === 'mingpan') {
    lines.push('Người dùng đang xem tab Bản mệnh trên lá số (chưa chọn đại hạn hay lưu niên).');
  } else if (focus?.view === 'daxian') {
    const idx = getDaXianIndexForYear(chart, n.lunarYear);
    const dx = idx >= 0 ? chart.daXians[idx] : undefined;
    const which = dx ? ` (${dx.startAge}-${dx.endAge} tuổi, cung gốc ${palaceShortVi(dx.palaceName)})` : '';
    lines.push(`Người dùng đang mở tab Đại hạn trên lá số, đang xem đại hạn hiện tại${which}.`);
  } else if (focus?.view === 'liunian') {
    lines.push(
      focus.year !== undefined
        ? `Người dùng đang mở tab Lưu niên trên lá số, năm đang chọn là ${ganzhiOfYear(focus.year)} (${focus.year}). Nếu họ nói "năm này" hoặc "năm đang xem" mà không nêu năm khác, hiểu là năm đó; "năm nay" vẫn là năm hiện tại ${yearGz}.`
        : 'Người dùng đang mở tab Lưu niên trên lá số.',
    );
  }

  if (n.lunarYear < birthYear) {
    lines.push(`Năm sinh trong lá số (${chart.birthInfo.year}) sau thời điểm hiện tại: chưa có vận hạn để cấp.`);
  }
  const { years, unavailable } = selectYears(birthYear, n.lunarYear, opts.userText ?? '', focus);
  const focusYear = focus?.view === 'liunian' ? focus.year : undefined;
  const blocks = years.map(y => {
    const tags: string[] = [];
    if (y === n.lunarYear) tags.push('NĂM HIỆN TẠI');
    else if (y === n.lunarYear + 1) tags.push('năm kế tiếp');
    if (y === focusYear) tags.push('năm đang chọn trên lá số');
    return describeYear(chart, y, tags, false);
  });
  const list = years.map(y => `${ganzhiOfYear(y)} ${y}`).join(', ') || 'không có';
  lines.push(`Các năm có dữ liệu (${years.length}): ${list}.`, ...blocks);

  for (const u of unavailable) {
    lines.push(
      u.reason === 'out-of-life'
        ? `Năm ${u.year} nằm ngoài khoảng đời của lá số (từ năm sinh ${birthYear} đến ${birthYear + MAX_LIFE_YEARS}): không có dữ liệu.`
        : `Năm ${u.year} chưa có dữ liệu trong lần hỏi này (tối đa ${MAX_YEARS} năm mỗi lần): hãy nói rõ và gợi ý người dùng hỏi đích danh năm đó.`,
    );
  }
  return `### Vận hạn\n<van_han>\n${lines.join('\n')}\n</van_han>`;
}

/** Vận hạn hiện tại gọn (chỉ năm âm lịch hiện tại) cho một lá số của hợp mệnh; `tag` là "van_han_A" hoặc "van_han_B". */
export function describeVanHanBrief(chart: ZiweiChart, now: Date, tag: 'van_han_A' | 'van_han_B', title: string): string {
  const n = getNowInfo(now);
  const yearGz = `${STEM_VI[n.yearStem]} ${BRANCH_VI[n.yearBranch]}`;
  const lines = [currentAgeLine(chart, n.lunarYear, yearGz)];
  if (n.lunarYear >= Math.trunc(chart.lunarInfo.lunarYear)) {
    lines.push(describeYear(chart, n.lunarYear, ['NĂM HIỆN TẠI'], true));
  }
  return `${title}\n<${tag}>\n${lines.join('\n')}\n</${tag}>`;
}

/** Số tuổi mụ tại thời điểm `now` (theo năm âm lịch). */
export function nominalAgeAt(chart: ZiweiChart, now: Date): number {
  return getNowInfo(now).lunarYear - Math.trunc(chart.lunarInfo.lunarYear) + 1;
}
