/**
 * Kiểm thử system prompt của agent Hợp mệnh: tiếng Việt thuần (không còn chữ Hán),
 * có đủ Lá số A/B, guardrail chung và guardrail riêng cho hợp mệnh.
 */

import { generateChart } from '../../lib/ziwei/algorithm';
import { AI_GUARDRAILS } from '../../lib/ai/guardrails';
import { HEMING_GUARDRAILS, HEMING_SYSTEM_PROMPT, buildHemingSystem } from '../../lib/ai/prompts/heming';
import { isChart } from '../../lib/ai/validate';
import type { BirthInfo } from '../../lib/ziwei/types';

let failed = 0;
function check(name: string, cond: boolean, detail?: string) {
  if (cond) console.log(`ok - ${name}`);
  else {
    failed++;
    console.log(`FAIL - ${name}${detail ? `: ${detail}` : ''}`);
  }
}

const hanOf = (s: string) => [...new Set(s.match(/[\u{4e00}-\u{9fff}]/gu) ?? [])].join('');

const births: BirthInfo[] = [
  { year: 1990, month: 5, day: 20, hour: 5, gender: 'female' },
  { year: 1988, month: 11, day: 3, hour: 2, gender: 'male' },
  { year: 1995, month: 2, day: 9, hour: 8, gender: 'male' }, // cùng giới với lá số B
  { year: 1975, month: 8, day: 27, hour: 11, gender: 'female' },
  { year: 2003, month: 12, day: 15, hour: 0, gender: 'female' },
];
const charts = births.map(b => generateChart(b));
const NOW = new Date('2026-12-08T03:00:00Z'); // 10:00 08/12/2026 giờ Việt Nam

check('isChart nhận lá số thật', charts.every(isChart));
check('isChart từ chối dữ liệu rỗng', !isChart({}) && !isChart(null) && !isChart('x'));
check('persona và guardrail không còn chữ Hán', hanOf(HEMING_SYSTEM_PROMPT) === '', hanOf(HEMING_SYSTEM_PROMPT));

let pairs = 0;
const problems = new Set<string>();
for (const a of charts) {
  for (const b of charts) {
    const sys = buildHemingSystem(a, b, NOW);
    pairs++;
    const han = hanOf(sys);
    if (han) problems.add(`chữ Hán: ${han}`);
    // Dấu câu CJK (ngoài 【】 của đề mục đầu ra bắt buộc).
    const cjkPunct = [...new Set(sys.replace(/[【】]/g, '').match(/[\u{3000}-\u{303f}\u{ff00}-\u{ffef}]/gu) ?? [])].join('');
    if (cjkPunct) problems.add(`dấu câu CJK: ${cjkPunct}`);
    if (!sys.includes('<la_so_A>') || !sys.includes('</la_so_B>')) problems.add('thiếu thẻ <la_so_A>/<la_so_B>');
    if (!sys.includes('nguyên tắc được ưu tiên')) problems.add('thiếu câu ưu tiên nguyên tắc hơn tư liệu');
    if (!sys.includes('### Lá số A') || !sys.includes('### Lá số B')) problems.add('thiếu Lá số A/B');
    if (sys.indexOf('### Lá số A') > sys.indexOf('### Lá số B')) problems.add('sai thứ tự A/B');
    if (!sys.includes(AI_GUARDRAILS)) problems.add('thiếu guardrail chung');
    if (!sys.includes(HEMING_GUARDRAILS)) problems.add('thiếu guardrail hợp mệnh');
    if ((sys.match(/Mười hai cung:/g) ?? []).length !== 2) problems.add('mô tả lá số không đủ 2 lần');
    if (sys.includes('Không tìm thấy cung')) problems.add('không tìm thấy cung Phu Thê');
    if ((sys.match(/tại cung Phu Thê:/g) ?? []).length < 2) problems.add('thiếu tóm tắt cung Phu Thê');
  }
}
check(`${pairs} cặp lá số: không chữ Hán, đủ Lá số A/B, đủ guardrail`, problems.size === 0, [...problems].join(' | '));

const sample = buildHemingSystem(charts[0], charts[1], NOW);
check('có đề mục Tổng quan duyên phận', sample.includes('**【Tổng quan duyên phận】**'));
check('có đề mục Điểm hợp', sample.includes('**【Điểm hợp】**'));
check('có thang điểm 5 sao', sample.includes('- 5 sao:') && sample.includes('- 1 sao:'));
check('dùng hệ Nghê Hải Hạ', sample.includes('Nghê Hải Hạ'));
check('guardrail nêu rõ cặp cùng giới', sample.includes('cùng giới'));

if (failed) {
  console.log(`${failed} kiểm thử thất bại`);
  process.exit(1);
}
console.log('Tất cả kiểm thử đạt');
