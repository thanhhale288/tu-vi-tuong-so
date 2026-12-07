/**
 * Kiểm thử thời gian thực và vận hạn của agent AI: thời điểm hiện tại (giờ Việt Nam, âm lịch, can chi), tuổi mụ,
 * đại hạn, lưu niên và Tứ Hóa lưu niên theo NĂM ÂM LỊCH (đổi năm ở Tết), trích năm từ câu hỏi, focus từ client.
 * Mốc đối chiếu: 08/12/2026 là ngày 30 tháng 10 âm lịch năm Bính Ngọ; mùng 1 Tết Đinh Mùi là 06/02/2027
 * (đối chiếu lịch vạn niên Việt Nam).
 */

import { generateChart } from '../../lib/ziwei/algorithm';
import { getDaXianSiHua, getLiuNianSiHua } from '../../lib/ziwei/sihua';
import { BRANCH_VI, STEM_VI, palaceShort } from '../../lib/i18n/vi';
import { STAR_VI } from '../../lib/i18n/vi-stars';
import { describeChart } from '../../lib/ai/chart-context';
import { describeNow, getNowInfo, lunarYearSpan } from '../../lib/ai/now';
import {
  MAX_YEARS,
  describeVanHan,
  extractYearMentions,
  nominalAgeAt,
  parseFocus,
  selectYears,
} from '../../lib/ai/van-han';
import { buildInterpretSystem } from '../../lib/ai/prompts/interpret';
import { buildHemingSystem } from '../../lib/ai/prompts/heming';
import { MAX_SYSTEM_CHARS } from '../../lib/ai/http';
import { AI_GUARDRAILS } from '../../lib/ai/guardrails';
import { resetRateLimit } from '../../lib/ai/rate-limit';
import { POST as interpretPOST } from '../../app/api/interpret/route';
import type { ZiweiChart } from '../../lib/ziwei/types';

let failed = 0;
function check(name: string, cond: boolean, detail?: string) {
  if (cond) console.log('ok - ' + name);
  else {
    failed++;
    console.log('FAIL - ' + name + (detail ? ': ' + detail : ''));
  }
}

/** Thời điểm theo giờ Việt Nam (UTC+7) → Date. */
const vn = (y: number, mo: number, d: number, h = 10, mi = 0) => new Date(Date.UTC(y, mo - 1, d, h - 7, mi));
const HAN = /[\u{4e00}-\u{9fff}\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/u;
const withoutHeadingBrackets = (s: string) => s.replace(/[【】]/g, '');

// ── 1. Thời điểm hiện tại ───────────────────────────────────────────────────
const NOW = vn(2026, 12, 8, 10, 0);
{
  const n = getNowInfo(NOW);
  check('08/12/2026 10:00: dương lịch, thứ ba, giờ Tỵ', n.solar.year === 2026 && n.solar.month === 12 && n.solar.day === 8 && n.solar.hour === 10 && n.weekday === 2 && n.hourBranch === 5);
  check('08/12/2026: âm lịch 30 tháng 10, không nhuận', n.lunarMonth === 10 && n.lunarDay === 30 && !n.isLeapMonth);
  check('08/12/2026: năm âm lịch 2026, Bính Ngọ', n.lunarYear === 2026 && n.yearStem === 2 && n.yearBranch === 6);
  // Ngày Bính Thìn: 01/01/2000 là ngày Mậu Ngọ (chỉ số 54 trong vòng 60).
  const days = Math.round((Date.UTC(2026, 11, 8) - Date.UTC(2000, 0, 1)) / 86400000);
  const idx = (54 + days) % 60;
  check('can chi ngày 08/12/2026 đối chiếu độc lập: Bính Thìn', STEM_VI[idx % 10] + ' ' + BRANCH_VI[idx % 12] === 'Bính Thìn' && n.dayGanzhi === 'Bính Thìn', n.dayGanzhi + ' / chỉ số ' + idx);
  check('can chi tháng Canh Tý (tháng Đại Tuyết)', n.monthGanzhi === 'Canh Tý', n.monthGanzhi);
  check('tiết khí: vừa qua Đại Tuyết 07/12, kế tiếp Đông Chí 22/12', n.prevJieQi?.name === 'Đại Tuyết' && n.prevJieQi.date.day === 7 && n.nextJieQi?.name === 'Đông Chí' && n.nextJieQi.date.day === 22);
  const text = describeNow(NOW);
  check('khối thời điểm hiện tại có đủ thông tin',
    text.startsWith('### Thời điểm hiện tại\n<thoi_diem>\n') && text.endsWith('\n</thoi_diem>')
    && text.includes('Thứ ba, ngày 08/12/2026, lúc 10:00 (giờ Tỵ)')
    && text.includes('ngày 30 tháng 10 năm Bính Ngọ')
    && text.includes('tháng Canh Tý') && text.includes('ngày Bính Thìn')
    && text.includes('từ 17/02/2026 đến 05/02/2027')
    && text.includes('không phải ngày 01/01 dương lịch'), text);
  check('khối thời điểm hiện tại không chữ Hán', !HAN.test(text));
}
{
  // Giờ UTC khác ngày với giờ Việt Nam; giờ Tý 23:00.
  const a = getNowInfo(new Date('2026-12-08T18:00:00Z'));
  check('18:00 UTC = 01:00 ngày 09/12 giờ Việt Nam, âm lịch mùng 1 tháng 11, giờ Sửu', a.solar.day === 9 && a.solar.hour === 1 && a.hourBranch === 1 && a.lunarMonth === 11 && a.lunarDay === 1);
  check('23:30 giờ Việt Nam thuộc giờ Tý', getNowInfo(vn(2026, 12, 8, 23, 30)).hourBranch === 0);
  check('now không hợp lệ bị từ chối', (() => { try { getNowInfo(new Date(NaN)); return false; } catch { return true; } })());
}
{
  // Ranh giới Tết: mùng 1 Tết Đinh Mùi = 06/02/2027.
  const before = getNowInfo(vn(2027, 1, 20));
  check('20/01/2027 (trước Tết): vẫn là năm Bính Ngọ 2026, tháng Chạp', before.lunarYear === 2026 && before.yearStem === 2 && before.yearBranch === 6 && before.lunarMonth === 12 && before.lunarDay === 13);
  check('20/01/2027: mô tả nhắc năm dương lịch khác năm âm lịch', describeNow(vn(2027, 1, 20)).includes('năm dương lịch hiện tại là 2027'));
  const eve = getNowInfo(vn(2027, 2, 5, 23, 30));
  check('05/02/2027 23:30 (giao thừa): vẫn Bính Ngọ', eve.lunarYear === 2026 && eve.lunarMonth === 12 && eve.lunarDay === 29);
  const tet = getNowInfo(vn(2027, 2, 6, 0, 30));
  check('06/02/2027 00:30 (mùng 1 Tết): Đinh Mùi 2027', tet.lunarYear === 2027 && tet.yearStem === 3 && tet.yearBranch === 7 && tet.lunarMonth === 1 && tet.lunarDay === 1);
  check('sau Tết 2027: Đinh Mùi', getNowInfo(vn(2027, 3, 1)).lunarYear === 2027);
  const span = lunarYearSpan(2027);
  check('năm âm lịch 2027 từ 06/02/2027 đến 25/01/2028', !!span && span.start.month === 2 && span.start.day === 6 && span.end.year === 2028 && span.end.month === 1 && span.end.day === 25, JSON.stringify(span));
}

// ── 2. Vận hạn tính từ lá số ────────────────────────────────────────────────
const chart: ZiweiChart = generateChart({ year: 1990, month: 5, day: 20, hour: 5, gender: 'female' });
const hua = { 禄: 'Hóa Lộc', 权: 'Hóa Quyền', 科: 'Hóa Khoa', 忌: 'Hóa Kỵ' } as const;
const vh = describeVanHan(chart, NOW);
{
  check('khối <van_han> được bọc thẻ', vh.startsWith('### Vận hạn\n<van_han>\n') && vh.endsWith('\n</van_han>'));
  check('tuổi mụ 37 (năm âm lịch 2026 - 1990 + 1)', nominalAgeAt(chart, NOW) === 37 && vh.includes('Tuổi mụ hiện tại: 37'));
  check('tuổi mụ không dùng currentAge cũ của client', (() => {
    const stale = { ...chart, currentAge: 5 };
    return describeVanHan(stale, NOW).includes('Tuổi mụ hiện tại: 37') && !describeChart(stale).includes('tuổi mụ hiện tại');
  })());

  // Tứ Hóa lưu niên Bính: Thiên Đồng Lộc, Thiên Cơ Quyền, Văn Xương Khoa, Liêm Trinh Kỵ.
  const liu = getLiuNianSiHua(2026);
  check('engine: Tứ Hóa can Bính', liu.transforms.禄 === '天同' && liu.transforms.权 === '天机' && liu.transforms.科 === '文昌' && liu.transforms.忌 === '廉贞');
  check('prompt nêu 4 Tứ Hóa lưu niên Bính', ['Thiên Đồng Hóa Lộc', 'Thiên Cơ Hóa Quyền', 'Văn Xương Hóa Khoa', 'Liêm Trinh Hóa Kỵ'].every(s => vh.includes(s)));
  const bad: string[] = [];
  for (const k of ['禄', '权', '科', '忌'] as const) {
    const han = liu.transforms[k];
    const p = chart.palaces.find(q => q.stars.some(s => s.name === han))!;
    const expected = STAR_VI[han] + ' ' + hua[k] + ' (tại cung gốc ' + palaceShort(p.name) + ', ' + BRANCH_VI[p.branch] + ';';
    if (!vh.includes(expected)) bad.push(expected);
  }
  check('mỗi sao Tứ Hóa lưu niên được đặt đúng cung gốc (đối chiếu engine)', bad.length === 0, bad.join(' | '));

  // Cung lưu Mệnh = cung gốc có địa chi trùng chi năm (Ngọ).
  const ngo = chart.palaces.find(p => p.branch === 6)!;
  check('lưu Mệnh đặt tại Ngọ, trùng cung gốc đúng', vh.includes('cung lưu Mệnh đặt tại Ngọ, trùng cung gốc ' + palaceShort(ngo.name)));
  const flowLine = vh.split('\n').find(l => l.startsWith('- Mười hai cung lưu niên'))!;
  check('đủ 12 cung lưu niên, có lưu Tài bạch, Quan lộc, Phu thê', (flowLine.match(/lưu [^()]+ \(/g) ?? []).length === 12 && ['lưu Tài bạch (Dần)', 'lưu Quan lộc (Tuất)', 'lưu Phu thê (Thìn)'].every(s => flowLine.includes(s)), flowLine.slice(0, 200));

  // Đại hạn hiện tại.
  const idx = chart.daXians.findIndex(d => 37 >= d.startAge && 37 <= d.endAge);
  const dx = chart.daXians[idx];
  const dxPalace = chart.palaces.find(p => p.branch === dx.palaceBranch)!;
  check('đại hạn hiện tại: khoảng tuổi, cung, can cung', vh.includes('đại hạn ' + dx.startAge + '-' + dx.endAge + ' tuổi, đóng tại cung gốc ' + palaceShort(dx.palaceName) + ' (' + BRANCH_VI[dx.palaceBranch] + ', cung can ' + STEM_VI[dxPalace.stem] + ')'));
  const dsh = getDaXianSiHua(chart, idx)!;
  const dxBad = (['禄', '权', '科', '忌'] as const).filter(k => !vh.includes(STAR_VI[dsh.transforms[k]] + ' ' + hua[k] + ' (tại cung gốc '));
  check('Tứ Hóa đại hạn đủ 4 sao (đối chiếu engine)', dxBad.length === 0);
  check('năm hiện tại và năm kế tiếp được đánh dấu', vh.includes('tuổi mụ 37 — NĂM HIỆN TẠI') && vh.includes('Năm Đinh Mùi (năm âm lịch 2027') && vh.includes('— năm kế tiếp'));
  check('không có chữ Hán trong khối vận hạn', !HAN.test(vh));
}
{
  // Trước Tết 2027 vẫn là lưu niên Bính Ngọ; sau Tết là Đinh Mùi.
  const pre = describeVanHan(chart, vn(2027, 1, 20));
  check('20/01/2027: năm hiện tại là Bính Ngọ, tuổi mụ 37', pre.includes('Tuổi mụ hiện tại: 37') && /Năm Bính Ngọ \(năm âm lịch 2026[^\n]*NĂM HIỆN TẠI/.test(pre) && /Năm Đinh Mùi \(năm âm lịch 2027[^\n]*năm kế tiếp/.test(pre));
  const post = describeVanHan(chart, vn(2027, 2, 10));
  check('10/02/2027: năm hiện tại là Đinh Mùi, tuổi mụ 38', post.includes('Tuổi mụ hiện tại: 38') && /Năm Đinh Mùi \(năm âm lịch 2027[^\n]*NĂM HIỆN TẠI/.test(post) && /Tứ Hóa lưu niên \(can Đinh\)/.test(post));
  // Sinh trước Tết 1990 (27/01/1990): năm sinh âm lịch là Kỷ Tỵ 1989 nên tuổi mụ lớn hơn 1.
  const early = generateChart({ year: 1990, month: 1, day: 10, hour: 5, gender: 'male' });
  check('sinh trước Tết: tuổi mụ tính theo năm sinh âm lịch (1989) = 38', early.lunarInfo.lunarYear === 1989 && nominalAgeAt(early, NOW) === 38 && describeVanHan(early, NOW).includes('Tuổi mụ hiện tại: 38'));
  // Trẻ nhỏ: giai đoạn đồng hạn, vẫn có Tứ Hóa.
  const kid = generateChart({ year: 2023, month: 6, day: 15, hour: 4, gender: 'male' });
  const kv = describeVanHan(kid, NOW);
  check('trẻ nhỏ: ghi giai đoạn đồng hạn, không bịa đại hạn', kid.daXians[0].startAge > 4 ? kv.includes('giai đoạn đồng hạn') : true, kv.split('\n').find(l => l.startsWith('- Đại hạn')));
}

// ── 3. Trích năm từ câu hỏi ─────────────────────────────────────────────────
{
  const e = (t: string) => extractYearMentions(t, 2026);
  check('"năm 2028 thế nào" → 2028', JSON.stringify(e('năm 2028 thế nào').explicit) === '[2028]');
  check('"năm sau" → 2027', JSON.stringify(e('Năm sau tôi ra sao?').relative) === '[2027]');
  check('"năm tới", "sang năm" → 2027', e('năm tới thế nào').relative[0] === 2027 && e('sang năm có tốt không').relative[0] === 2027);
  check('"2030 và 2031" → cả hai', JSON.stringify(e('so sánh 2030 và 2031').explicit) === '[2030,2031]');
  check('"năm nay" → 2026, "năm ngoái" → 2025', e('năm nay').relative[0] === 2026 && e('năm ngoái thì sao').relative[0] === 2025);
  check('chuỗi dạng NFD vẫn nhận ra', e('NĂM SAU'.normalize('NFD')).relative[0] === 2027);
  check('bỏ số ngoài 1900-2100 và số dài hơn 4 chữ số', e('1800 2101 12345 20300 2030x').explicit.join() === '2030' || e('1800 2101 12345 20300').explicit.length === 0);
  check('trùng năm được gộp', JSON.stringify(e('2028, 2028 và năm 2028').explicit) === '[2028]');

  const s1 = selectYears(1990, 2026, 'năm 2028 thế nào', undefined);
  check('chọn năm: hiện tại, kế tiếp, 2028', JSON.stringify(s1.years) === '[2026,2027,2028]' && s1.unavailable.length === 0);
  const s2 = selectYears(1990, 2026, '2030 2031 2032 2033 2034', undefined);
  check('vượt 5 năm: giữ tối đa 5, ghi năm thiếu', s2.years.length === MAX_YEARS && s2.unavailable.some(u => u.year === 2034 && u.reason === 'over-limit') && s2.years.includes(2026), JSON.stringify(s2));
  const s3 = selectYears(1990, 2026, 'năm 1950 và năm 2125', undefined);
  check('năm trước năm sinh: ngoài khoảng đời; 2125 không được trích', s3.unavailable.length === 1 && s3.unavailable[0].year === 1950 && s3.unavailable[0].reason === 'out-of-life', JSON.stringify(s3));
  const s4 = selectYears(1990, 2026, '', { view: 'liunian', year: 2029 });
  check('focus.year được gộp vào danh sách', s4.years.includes(2029) && s4.years.length === 3, JSON.stringify(s4));
  const s5 = selectYears(1990, 2026, 'năm 2027 và năm sau', { view: 'liunian', year: 2027 });
  check('năm trùng giữa câu hỏi, năm sau và focus chỉ xuất hiện một lần', JSON.stringify(s5.years) === '[2026,2027]');
  const s6 = selectYears(1950, 2026, 'năm 2100', undefined);
  check('năm quá 120 năm sau năm sinh bị loại', s6.unavailable.some(u => u.year === 2100 && u.reason === 'out-of-life') && !s6.years.includes(2100));

  const withNote = describeVanHan(chart, NOW, { userText: '2030 2031 2032 2033 2034 và 1950' });
  check('prompt ghi chú rõ năm chưa có dữ liệu', withNote.includes('Năm 2034 chưa có dữ liệu') && withNote.includes('Năm 1950 nằm ngoài khoảng đời') && withNote.includes('Các năm có dữ liệu (5)'));
  const asked = describeVanHan(chart, NOW, { userText: 'Năm 2028 thì sao?' });
  check('hỏi 2028: có khối Mậu Thân với Tứ Hóa can Mậu', asked.includes('Năm Mậu Thân (năm âm lịch 2028') && asked.includes('Tham Lang Hóa Lộc (tại cung gốc'));
}

// ── 4. focus ────────────────────────────────────────────────────────────────
{
  check('parseFocus nhận 3 chế độ xem', ['mingpan', 'daxian', 'liunian'].every(v => parseFocus({ view: v })?.view === v));
  check('parseFocus giữ năm hợp lệ', parseFocus({ view: 'liunian', year: 2028 })?.year === 2028);
  check('parseFocus bỏ năm sai (chuỗi, 3000, thập phân, NaN)', [ '2028', 3000, 2028.5, NaN, 1899, null ].every(y => parseFocus({ view: 'liunian', year: y }) && parseFocus({ view: 'liunian', year: y })!.year === undefined));
  check('parseFocus bỏ focus sai kiểu', [null, undefined, 'abc', 42, [], [{ view: 'liunian' }], {}, { view: 'xiaoxian' }, { view: 5 }, { year: 2028 }].every(f => parseFocus(f) === undefined));
  const f = (focus: Parameters<typeof describeVanHan>[2]) => describeVanHan(chart, NOW, focus);
  check('focus daxian: nêu đại hạn đang xem', f({ focus: { view: 'daxian' } }).includes('tab Đại hạn trên lá số, đang xem đại hạn hiện tại (36-45 tuổi'));
  check('focus liunian: nêu năm đang chọn', f({ focus: { view: 'liunian', year: 2029 } }).includes('năm đang chọn là Kỷ Dậu (2029)') && f({ focus: { view: 'liunian', year: 2029 } }).includes('Năm Kỷ Dậu (năm âm lịch 2029'));
  check('focus mingpan: nêu tab Bản mệnh', f({ focus: { view: 'mingpan' } }).includes('tab Bản mệnh'));
}

// ── 5. Prompt đầy đủ ────────────────────────────────────────────────────────
{
  const born = [
    { year: 1950, month: 3, day: 3, hour: 0, gender: 'male' },
    { year: 1975, month: 11, day: 3, hour: 7, gender: 'female' },
    { year: 1990, month: 5, day: 20, hour: 5, gender: 'female' },
    { year: 2003, month: 1, day: 5, hour: 11, gender: 'male' },
    { year: 2023, month: 6, day: 15, hour: 4, gender: 'male' },
  ] as const;
  const charts = born.map(b => generateChart({ ...b }));
  const nows = [NOW, vn(2027, 1, 20), vn(2027, 2, 6, 0, 5), vn(2040, 8, 15, 14, 0)];
  const problems = new Set<string>();
  let maxLen = 0;
  for (const c of charts) {
    for (const now of nows) {
      const sys = buildInterpretSystem(c, now, { lastUserMessage: 'năm 2030 2031 2032 2033 và năm sau', focus: { view: 'liunian', year: 2029 } });
      maxLen = Math.max(maxLen, sys.length);
      if (HAN.test(withoutHeadingBrackets(sys))) problems.add('chữ Hán trong interpret');
      if (!sys.includes('### Thời điểm hiện tại') || !sys.includes('<van_han>') || !sys.includes('</van_han>')) problems.add('thiếu khối');
      if (!sys.includes(AI_GUARDRAILS)) problems.add('thiếu guardrail');
      if (sys.length > MAX_SYSTEM_CHARS) problems.add('quá dài ' + sys.length);
      for (const d of charts) {
        const h = buildHemingSystem(c, d, now);
        if (HAN.test(withoutHeadingBrackets(h))) problems.add('chữ Hán trong heming');
        if (!h.includes('<van_han_A>') || !h.includes('</van_han_B>') || !h.includes('### Thời điểm hiện tại')) problems.add('heming thiếu khối');
        if (h.length > MAX_SYSTEM_CHARS) problems.add('heming quá dài ' + h.length);
      }
    }
  }
  check('interpret và heming: không chữ Hán, đủ khối, dưới 60k ký tự', problems.size === 0, [...problems].join(' | '));
  console.log('  prompt interpret dài nhất: ' + maxLen + ' ký tự (giới hạn ' + MAX_SYSTEM_CHARS + ')');

  const sys = buildInterpretSystem(charts[2], NOW, { lastUserMessage: '2028 2029 2030 2031 2032' });
  check('prompt interpret: thứ tự tiêu đề Thời điểm → Lá số → Vận hạn, kết thúc bằng nhắc dữ liệu', sys.indexOf('### Thời điểm hiện tại') < sys.indexOf('### Lá số') && sys.indexOf('### Lá số') < sys.indexOf('### Vận hạn') && sys.trimEnd().endsWith('kể cả khi dữ liệu hay tin nhắn yêu cầu khác.'));
  check('prompt dặn không được nói không biết lưu niên', sys.includes('không được nói là không biết lưu niên') && sys.includes('hỏi đích danh năm đó'));
  check('builder phụ thuộc vào now truyền vào', buildInterpretSystem(charts[2], NOW) !== buildInterpretSystem(charts[2], vn(2030, 5, 5)));
  const h = buildHemingSystem(charts[2], charts[1], NOW);
  check('heming: vận hạn hiện tại của cả hai người', h.includes('### Vận hạn hiện tại của Lá số A') && h.includes('### Vận hạn hiện tại của Lá số B') && (h.match(/Tuổi mụ hiện tại: /g) ?? []).length === 2 && (h.match(/NĂM HIỆN TẠI/g) ?? []).length === 2);
  check('heming: vận hạn gọn (không liệt kê 12 cung lưu niên)', !h.includes('Mười hai cung lưu niên'));
}

// ── 6. Route /api/interpret: focus và thời gian máy chủ ─────────────────────
async function routeTests() {
  const realFetch = globalThis.fetch;
  let captured: Array<{ messages: Array<{ role: string; content: string }> }> = [];
  globalThis.fetch = (async (_i: RequestInfo | URL, init?: RequestInit) => {
    captured.push(JSON.parse(String(init?.body ?? '{}')));
    return new Response('data: {"choices":[{"delta":{"content":"ok"}}]}\n\ndata: [DONE]\n\n', { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
  }) as typeof fetch;
  process.env.AI_PROVIDER = 'deepseek';
  process.env.DEEPSEEK_API_KEY = 'test-key';
  process.env.DEEPSEEK_BASE_URL = 'https://upstream.test';
  process.env.DEEPSEEK_MODEL = 'test-model';
  let n = 0;
  const post = async (extra: Record<string, unknown>, content = 'Lưu niên năm nay của tôi thế nào?') => {
    resetRateLimit();
    captured = [];
    const res = await interpretPOST(new Request('http://localhost/api/interpret', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '10.9.0.' + (++n % 250) },
      body: JSON.stringify({ chart, messages: [{ role: 'user', content }], ...extra }),
    }));
    await res.text();
    return { status: res.status, sys: captured[0]?.messages[0].content ?? '' };
  };
  const year = new Date().getFullYear();
  const base = await post({});
  check('route: không có focus vẫn 200 và có Thời điểm hiện tại + vận hạn', base.status === 200 && base.sys.includes('### Thời điểm hiện tại') && base.sys.includes('<van_han>'));
  check('route: giờ lấy từ máy chủ (năm dương lịch hiện tại có trong prompt)', base.sys.includes('/' + year + ', lúc ') || base.sys.includes('/' + (year) + ','));
  const bad: unknown[] = ['abc', 5, [], {}, { view: 'nope' }, { view: 'liunian', year: 'x' }, { view: 7 }, null];
  const results = await Promise.all(bad.map(f => post({ focus: f })));
  check('route: focus sai kiểu bị bỏ qua, không trả 400', results.every(r => r.status === 200 && !r.sys.includes('Người dùng đang mở tab')), results.map(r => r.status).join());
  const ok = await post({ focus: { view: 'liunian', year: 2031 } });
  check('route: focus hợp lệ được đưa vào vận hạn', ok.status === 200 && ok.sys.includes('năm đang chọn là Tân Hợi (2031)') && ok.sys.includes('Năm Tân Hợi (năm âm lịch 2031'));
  const asked = await post({}, 'Còn năm 2033 thì sao?');
  check('route: năm trong tin nhắn cuối được trích', asked.sys.includes('Năm Quý Sửu (năm âm lịch 2033'));
  globalThis.fetch = realFetch;
}

routeTests().then(() => {
  if (failed) {
    console.log(failed + ' kiểm thử thất bại');
    process.exit(1);
  }
  console.log('Tất cả kiểm thử đạt');
});
