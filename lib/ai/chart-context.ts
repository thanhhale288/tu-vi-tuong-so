/**
 * Mô tả lá số bằng tiếng Việt (âm Hán Việt) để đưa vào system prompt của agent AI.
 * Engine trả tên sao/cung bằng chữ Hán; ở đây chỉ dịch giá trị hiển thị, không đổi khóa tra cứu.
 */

import type { Palace, Star, ZiweiChart } from '@/lib/ziwei/types';
import {
  BRANCH_VI,
  STEM_VI,
  SIHUA_FULL_VI,
  SIHUA_VI,
  PALACE_VI,
  brightnessVi,
  normalizePalaceKey,
} from '@/lib/i18n/vi';
import { STAR_VI } from '@/lib/i18n/vi-stars';
import { clean, lookup } from './sanitize';

/** Bảng phụ: sao chưa có trong STAR_VI (khóa giữ chữ Hán của engine). */
const STAR_EXTRA_VI: Record<string, string> = {};

/** Bảng độ sáng hợp lệ (Hán → Việt): 7 bậc chuẩn + 闲, 地. Giá trị lạ từ client bị bỏ. */
const BRIGHTNESS_VI: Readonly<Record<string, string>> = {
  庙: brightnessVi('庙'),
  旺: brightnessVi('旺'),
  得: brightnessVi('得'),
  利: brightnessVi('利'),
  平: brightnessVi('平'),
  不: brightnessVi('不'),
  陷: brightnessVi('陷'),
  闲: 'Nhàn',
  地: 'Địa',
};

/** Ngũ hành cục: Hán → Hán Việt (chữ thường ở sau "Ngũ hành cục"). */
const JU_AI_VI: Record<string, string> = {
  水二局: 'Thủy nhị cục',
  木三局: 'Mộc tam cục',
  金四局: 'Kim tứ cục',
  土五局: 'Thổ ngũ cục',
  火六局: 'Hỏa lục cục',
};

/** Âm dương + giới tính. */
const YINYANG_GENDER_VI: Record<string, string> = {
  阳男: 'Dương nam',
  阴男: 'Âm nam',
  阳女: 'Dương nữ',
  阴女: 'Âm nữ',
};

const STEM_HAN = '甲乙丙丁戊己庚辛壬癸';
const BRANCH_HAN = '子丑寅卯辰巳午未申酉戌亥';

const num = (v: unknown): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

function starName(name: unknown): string {
  return lookup(STAR_VI, name) ?? lookup(STAR_EXTRA_VI, name) ?? clean(name);
}

function branchName(i: unknown): string {
  return typeof i === 'number' && Number.isInteger(i) ? BRANCH_VI[i] ?? '?' : '?';
}

function stemName(i: unknown): string {
  return typeof i === 'number' && Number.isInteger(i) ? STEM_VI[i] ?? '?' : '?';
}

/** "Hóa Lộc"... từ ký tự Tứ Hóa (禄/权/科/忌); giá trị lạ trả về null. */
function sihuaFull(v: unknown): string | null {
  return typeof v === 'string' ? lookup(SIHUA_FULL_VI, '化' + v) ?? null : null;
}

/** "Nhâm Ngọ" từ chuỗi can chi Hán (vd 壬午); ký tự lạ giữ nguyên đã làm sạch. */
function ganzhiHan(s: string): string {
  return Array.from(s)
    .map(ch => {
      const si = STEM_HAN.indexOf(ch);
      if (si >= 0) return STEM_VI[si];
      const bi = BRANCH_HAN.indexOf(ch);
      if (bi >= 0) return BRANCH_VI[bi];
      return clean(ch, 4);
    })
    .filter(Boolean)
    .join(' ');
}

/** Tên cung ngắn tiếng Việt ("Phu thê"); tên lạ được làm sạch và giữ nguyên. */
export function palaceShortVi(name: unknown): string {
  const raw = clean(name, 20);
  return lookup(PALACE_VI, normalizePalaceKey(raw)) ?? raw.replace(/宫$/, '');
}

/** Tên cung đầy đủ: "cung Phu thê". */
function palaceName(name: unknown): string {
  return `cung ${palaceShortVi(name)}`;
}

function describeStar(s: Star): string {
  const bri = lookup(BRIGHTNESS_VI, s.brightnessRaw);
  const sh = sihuaFull(s.siHua);
  return `${starName(s.name)}${bri ? ` (${bri})` : ''}${sh ? ` ${sh}` : ''}`;
}

/** Mô tả một cung: tên, can chi, nhãn đặc biệt, đại hạn, sao, mượn đối cung, tự hóa. */
export function describePalace(p: Palace): string {
  const stars = p.stars.map(describeStar).join(', ');
  const tags = [
    p.isMingGong ? 'cung Mệnh' : '',
    p.isShenGong ? 'cung Thân' : '',
    p.isCurrentDaXian ? 'đại hạn hiện tại' : '',
  ].filter(Boolean).join(', ');
  const empty = p.isEmpty
    ? ` (cung vô chính diệu, mượn đối cung ${p.borrowedFromName ? palaceShortVi(p.borrowedFromName) : '?'}: ${
        (p.borrowedStars ?? []).map(starName).join(', ') || 'không có'
      })`
    : '';
  const self = p.selfSihua?.length
    ? `; cung can tự hóa: ${p.selfSihua
        .flatMap(m => {
          const hua = sihuaFull(m.siHua);
          return hua ? [`${starName(m.starName)} ${hua}`] : [];
        })
        .join(', ') || 'không rõ'}`
    : '';
  const age = p.daXianAge ? `, đại hạn ${num(p.daXianAge[0])}-${num(p.daXianAge[1])} tuổi` : '';
  return `- ${palaceName(p.name)} (${stemName(p.stem)} ${branchName(p.branch)}${tags ? `; ${tags}` : ''}${age}): ${stars || 'không có sao'}${empty}${self}`;
}

/** Mô tả toàn bộ lá số bằng tiếng Việt. */
export function describeChart(chart: ZiweiChart): string {
  const b = chart.birthInfo;
  const l = chart.lunarInfo;
  const ju = lookup(JU_AI_VI, chart.wuxingJuName) ?? clean(chart.wuxingJuName, 20);
  const lines: string[] = [
    `Giới tính: ${b.gender === 'male' ? 'Nam' : 'Nữ'}${
      chart.yinYangGender ? ` (${lookup(YINYANG_GENDER_VI, chart.yinYangGender) ?? clean(chart.yinYangGender, 10)})` : ''
    }`,
    `Ngày dương lịch dùng để lập lá số: ${num(b.day)}/${num(b.month)}/${num(b.year)}, giờ ${branchName(b.hour)}`,
    `Âm lịch: ngày ${num(l.lunarDay)} tháng ${Math.abs(num(l.lunarMonth))}${l.isLeapMonth ? ' nhuận' : ''} năm ${num(l.lunarYear)}; năm ${stemName(l.yearStem)} ${branchName(l.yearBranch)}`,
  ];
  if (l.fourPillars?.length === 4) {
    const [y, m, d, h] = l.fourPillars.map(x => ganzhiHan(clean(x, 4)));
    lines.push(`Tứ trụ (theo tiết khí): năm ${y}, tháng ${m}, ngày ${d}, giờ ${h}`);
  }
  lines.push(
    `Ngũ hành cục: ${ju}; cung Mệnh tại ${branchName(chart.mingGongBranch)}, cung Thân tại ${branchName(chart.shenGongBranch)}; tuổi mụ hiện tại khoảng ${num(chart.currentAge)}`,
  );
  if (chart.mingZhu || chart.shenZhu) {
    lines.push(
      `Mệnh chủ: ${chart.mingZhu ? starName(chart.mingZhu) : 'không rõ'}; Thân chủ: ${chart.shenZhu ? starName(chart.shenZhu) : 'không rõ'}`,
    );
  }
  lines.push(
    'Mười hai cung:',
    ...chart.palaces.map(describePalace),
    'Đại hạn:',
    ...chart.daXians.map(d => {
      const sh = d.siHua;
      const sihua = sh
        ? ` — Tứ Hóa: ${SIHUA_VI['禄']} ${starName(sh.lu)}, ${SIHUA_VI['权']} ${starName(sh.quan)}, ${SIHUA_VI['科']} ${starName(sh.ke)}, ${SIHUA_VI['忌']} ${starName(sh.ji)}`
        : '';
      return `- ${num(d.startAge)}-${num(d.endAge)} tuổi: ${palaceName(d.palaceName)}${sihua}`;
    }),
  );
  return lines.join('\n');
}
