/** Bản dịch UI + thuật ngữ Tử Vi (giữ Hán + chú thích Việt). */

export const VI = {
  site: {
    title: 'Tử Vi Đẩu Số · Lá số',
    description:
      'Xếp đĩa Tử Vi theo hệ Nghê Hải Hạ (Thiên Kỷ). Nhập ngày giờ sinh để xem lá số cho bản thân hoặc người khác.',
    keywords: 'tử vi, tử vi đẩu số, lá số, xếp đĩa, Nghê Hải Hạ',
  },
  home: {
    brand: 'Tử Vi Đẩu Số',
    headline: 'Xem lá số cho bạn hoặc người khác',
    sub: 'Nhập ngày giờ sinh — engine xếp đĩa chạy ngay, không cần API key.',
    cta: 'Bắt đầu xếp đĩa',
    note: 'Bản open-source: có xếp đĩa + UI. Phần AI luận giải đầy đủ không nằm trong repo.',
  },
  chart: {
    title: 'Xếp đĩa Tử Vi',
    subtitle: 'Nhập thông tin sinh để tạo lá số tức thì.',
    demoNote: 'Trang demo engine open-source. Bạn có thể xem lá số cho bất kỳ ai khi có ngày giờ sinh.',
    back: '← Xếp đĩa lại',
    chartTitle: 'Lá số Tử Vi',
    brandShort: 'Tử Vi Đẩu Số',
  },
  form: {
    heading: '── Nhập thông tin sinh ──',
    name: 'Họ tên (tuỳ chọn)',
    namePlaceholder: 'Nhập họ tên người cần xem',
    birthDate: 'Ngày sinh (dương lịch)',
    year: 'Năm',
    month: 'Tháng',
    day: 'Ngày',
    monthOpt: (m: number) => `${m}`,
    dayOpt: (d: number) => `${d}`,
    location: 'Nơi sinh (hiệu chỉnh giờ mặt trời thật)',
    province: 'Tỉnh/TP',
    city: 'Quận / huyện',
    cityFirst: 'Chọn tỉnh',
    pickCity: '(chọn quận)',
    lonLine: (city: string, lon: number, offsetMin: number) =>
      `${city} · kinh độ ${lon.toFixed(1)}°Đ · lệch ${offsetMin > 0 ? '+' : ''}${offsetMin} phút`,
    locationHint: '* Nên chọn nơi sinh để hiệu chỉnh giờ mặt trời thật (chuẩn luận mệnh).',
    birthTime: 'Giờ sinh (giờ Việt Nam)',
    hourOpt: (h: number) => `${h.toString().padStart(2, '0')} giờ`,
    minuteOpt: (m: number) => `${m.toString().padStart(2, '0')} phút`,
    trueSolar: 'Giờ MT thật →',
    unknownTime: 'Không rõ giờ sinh — xếp theo Tý (23:00–01:00)',
    gender: 'Giới tính',
    male: '♂ Nam',
    female: '♀ Nữ',
    submit: 'Xếp đĩa ngay',
    loading: 'Đang xếp đĩa…',
    errYearRequired: 'Chọn năm sinh',
    errYearRange: 'Năm trong khoảng 1900–2026',
    errMonthRequired: 'Chọn tháng',
    errDayRequired: 'Chọn ngày',
    errInvalidDay: (m: number, d: number) => `Tháng ${m} không có ngày ${d}`,
    summaryDate: (y: number, m: number, d: number) => `${d}/${m}/${y}`,
    unknownHour: 'Không rõ giờ',
    hourBranch: (name: string) => `Giờ ${name}`,
  },
  timeNav: {
    natal: 'Bản mệnh',
    daxian: 'Đại hạn',
    daxianRange: (a: number, b: number) => `Đại hạn ${a}–${b}`,
    liunian: 'Lưu niên',
    sihuaLine: (label: string, stem: string) => `${label}·năm ${stem} tứ hóa:`,
    hua: (star: string, sh: string) => `${star} hóa ${sh}`,
  },
  board: {
    ming: 'Mệnh cung',
    shen: 'Thân cung',
    currentDaxian: 'Đại hạn hiện tại',
    age: (a: number, b: number) => `${a}–${b} tuổi`,
    leap: 'nhuận',
    legendHint: 'Bấm cung để xem tam phương tứ chính',
    emptyPalace: 'Cung không',
    badgeMing: 'Mệnh',
    badgeShen: 'Thân',
  },
  summary: {
    overview: 'Tổng quan mệnh cách',
    mingStars: 'Chủ tinh Mệnh cung',
    empty: 'Cung không',
    traits: 'Đặc điểm tính cách',
    juAndDaxian: 'Cục ngũ hành · Đại hạn hiện tại',
    agePalace: (a: number, b: number, palace: string) => `${a}~${b} tuổi · ${palace}`,
    solar: 'Dương lịch',
    lunar: 'Âm lịch',
    leapMonth: 'nhuận',
    yearHour: (gz: string, hour: string) => `Năm ${gz} · giờ ${hour}`,
    mingShen: (ming: string, shen: string) => `Mệnh ${ming} · Thân ${shen}`,
    natalSihua: 'Tứ hóa bản mệnh',
    hua: (sh: string) => `Hóa ${sh}`,
    patterns: 'Nhận diện cách cục',
    patternCount: (n: number) => `${n} cách cục`,
    required: 'Bắt buộc',
    bonus: 'Cộng điểm',
    breaking: 'Phá cách',
    source: 'Nguồn',
    daxianCourse: 'Hành trình đại hạn',
  },
  insight: {
    topics: {
      overview: 'Mệnh cách',
      love: 'Tình cảm',
      career: 'Sự nghiệp',
      wealth: 'Tài vận',
      health: 'Sức khỏe',
      personality: 'Tính cách',
    },
    generating: 'Đang tạo luận giải…',
    title: 'Luận giải',
    placeholder: 'Hỏi thêm, ví dụ: năm nay có nên đổi việc?',
    ask: 'Hỏi',
    apiMissing:
      'Bản open-source không có API luận AI (/api/interpret). Bạn tự triển khai nếu cần — xem README. Xếp đĩa không cần API key.',
    failed: 'Luận giải thất bại, thử lại sau.',
    typing: 'Đang soạn…',
    composing: 'Đang luận giải…',
  },
  chat: {
    title: 'AI luận giải lá số',
    sub: 'Tử Vi Đẩu Số · Nghê Hải Hạ',
    empty: 'Lá số đã sẵn — hỏi thêm hoặc chọn gợi ý bên dưới.',
    asker: 'Bạn',
    sage: 'Luận giải',
    send: 'Hỏi',
    placeholder: 'Hỏi thêm, ví dụ: năm nay có nên đổi việc?',
    presets: [
      'Mệnh cách tổng quan và tính cách của tôi thế nào?',
      'Tình cảm · hôn nhân ra sao?',
      'Sự nghiệp · tài vận nên đi hướng nào?',
      'Đại hạn hiện tại thuận hay nghịch?',
      'Sức khỏe cần lưu ý gì?',
      'Lưu niên năm nay thế nào?',
    ],
  },
  theme: {
    dark: 'Tối',
    light: 'Sáng',
    toLight: 'Chuyển giao diện sáng',
    toDark: 'Chuyển giao diện tối',
  },
} as const;

/** 12 cung: Hán → Việt (hiển thị) */
export const PALACE_VI: Record<string, string> = {
  命宫: 'Mệnh',
  兄弟宫: 'Huynh đệ',
  夫妻宫: 'Phu thê',
  子女宫: 'Tử nữ',
  财帛宫: 'Tài bạch',
  疾厄宫: 'Tật ách',
  迁移宫: 'Thiên di',
  交友宫: 'Giao hữu',
  仆役宫: 'Giao hữu',
  奴仆宫: 'Giao hữu',
  官禄宫: 'Quan lộc',
  田宅宫: 'Điền trạch',
  福德宫: 'Phúc đức',
  父母宫: 'Phụ mẫu',
  身宫: 'Thân',
};

/** Chuẩn hoá tên cung engine (có/không chữ 宫, 仆役 ≈ 交友). */
export function normalizePalaceKey(name: string): string {
  if (!name) return name;
  const full = name.endsWith('宫') ? name : `${name}宫`;
  if (full === '仆役宫' || full === '奴仆宫') return '交友宫';
  return full;
}

/** Tứ hóa chú thích ngắn */
export const SIHUA_VI: Record<string, string> = {
  禄: 'Lộc',
  权: 'Quyền',
  科: 'Khoa',
  忌: 'Kỵ',
};

export const SIHUA_FULL_VI: Record<string, string> = {
  化禄: 'Hóa Lộc',
  化权: 'Hóa Quyền',
  化科: 'Hóa Khoa',
  化忌: 'Hóa Kỵ',
};

/** Địa chi đọc Việt (vẫn hiện chữ Hán trên lá số) */
export const BRANCH_VI = [
  'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ',
  'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi',
] as const;

export const STEM_VI = [
  'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý',
] as const;

export const JU_VI: Record<string, string> = {
  水二局: 'Thủy Nhị Cục',
  木三局: 'Mộc Tam Cục',
  金四局: 'Kim Tứ Cục',
  土五局: 'Thổ Ngũ Cục',
  火六局: 'Hỏa Lục Cục',
};

export function palaceLabel(name: string, withHan = true): string {
  const key = normalizePalaceKey(name);
  const vi = PALACE_VI[key] ?? key.replace(/宫$/, '');
  if (!withHan) return vi;
  const short = key.replace(/宫$/, '');
  // Tránh "Mệnh (Mệnh)" khi vi trùng short hoặc short đã là Việt
  if (!short || vi === short || !/[\u4e00-\u9fff]/.test(short)) return vi;
  return `${vi} (${short})`;
}

export function palaceShort(name: string): string {
  const key = normalizePalaceKey(name);
  return PALACE_VI[key] ?? name.replace(/宫$/, '');
}

export function juLabel(name: string, withHan = true): string {
  const vi = JU_VI[name];
  if (!vi) return name;
  return withHan ? `${vi} (${name})` : vi;
}

export function siHuaLabel(sh: string): string {
  return SIHUA_VI[sh] ?? sh;
}


import {
  STAR_VI,
  starLabel,
  starShort,
  branchLabel as branchLabelByIndex,
  branchShort,
  stemLabel as stemLabelByIndex,
  localizeZiweiText,
} from './vi-stars';
import {
  PATTERN_VI,
  patternLabel,
  patternDescription,
  patternConditionLine,
  patternSource,
} from './vi-patterns';

export {
  STAR_VI,
  starLabel,
  starShort,
  branchShort,
  localizeZiweiText,
  PATTERN_VI,
  patternLabel,
  patternDescription,
  patternConditionLine,
  patternSource,
};

/** Nhận index hoặc chữ Hán (tương thích caller cũ). */
export function branchLabel(hanOrIndex: string | number, withHan = true): string {
  if (typeof hanOrIndex === 'number') return branchLabelByIndex(hanOrIndex, withHan);
  const idx = '子丑寅卯辰巳午未申酉戌亥'.indexOf(hanOrIndex);
  return idx >= 0 ? branchLabelByIndex(idx, withHan) : hanOrIndex;
}

export function stemLabel(hanOrIndex: string | number, withHan = true): string {
  if (typeof hanOrIndex === 'number') return stemLabelByIndex(hanOrIndex, withHan);
  const idx = '甲乙丙丁戊己庚辛壬癸'.indexOf(hanOrIndex);
  return idx >= 0 ? stemLabelByIndex(idx, withHan) : hanOrIndex;
}

export const SHIER_SHEN_VI: Record<string, string> = {
  岁建: 'Tuế Kiến', 晦气: 'Hối Khí', 丧门: 'Tang Môn', 贯索: 'Quán Sách',
  官符: 'Quan Phù', 小耗: 'Tiểu Hao', 岁破: 'Tuế Phá', 大耗: 'Đại Hao',
  龙德: 'Long Đức', 白虎: 'Bạch Hổ', 天德: 'Thiên Đức', 吊客: 'Điếu Khách',
  病符: 'Bệnh Phù',
  将星: 'Tướng Tinh', 攀鞍: 'Phan An', 岁驿: 'Tuế Dịch', 息神: 'Tức Thần',
  华盖: 'Hoa Cái', 劫煞: 'Kiếp Sát', 灾煞: 'Tai Sát', 天煞: 'Thiên Sát',
  指背: 'Chỉ Bối', 咸池: 'Hàm Trì', 月煞: 'Nguyệt Sát', 亡神: 'Vong Thần',
  博士: 'Bác Sĩ', 力士: 'Lực Sĩ', 青龙: 'Thanh Long', 将军: 'Tướng Quân',
  奏书: 'Tấu Thư', 飞廉: 'Phi Liêm', 喜神: 'Hỷ Thần', 伏兵: 'Phục Binh',
};

export const TRAIT_VI: Record<string, string> = {
  尊贵: 'Tôn quý', 独立: 'Độc lập', 领导: 'Lãnh đạo',
  智慧: 'Trí tuệ', 机变: 'Cơ biến', 善谋: 'Giỏi mưu',
  阳刚: 'Dương cương', 官贵: 'Quan quý', 慷慨: 'Khảng khái',
  财富: 'Tài phú', 刚毅: 'Cương nghị', 果断: 'Quả đoán',
  温和: 'Ôn hòa', 享福: 'Hưởng phúc', 随缘: 'Tùy duyên',
  才艺: 'Tài nghệ', 桃花: 'Đào hoa', 多变: 'Đa biến',
  财库: 'Tài khố', 稳重: 'Ổn trọng', 保守: 'Bảo thủ',
  柔美: 'Nhu mỹ', 细腻: 'Tế nhị',
  欲望: 'Dục vọng', 多才: 'Đa tài',
  善辩: 'Thiện biện', 多思: 'Đa tư', 口才: 'Khẩu tài',
  辅佐: 'Phụ tá', 行政: 'Hành chính', 稳健: 'Ổn kiện',
  荫护: 'Ẩm hộ', 医药: 'Y dược', 长辈: 'Trưởng bối',
  将星: 'Tướng tinh', 果决: 'Quả quyết', 孤克: 'Cô khắc',
  开创: 'Khai sáng', 变动: 'Biến động', 破旧: 'Phá cựu',
};

export const NATURE_VI: Record<string, string> = {
  帝王星: 'Đế vương tinh', 智慧星: 'Trí tuệ tinh', 贵人星: 'Quý nhân tinh',
  财帛星: 'Tài bạch tinh', 福德星: 'Phúc đức tinh', 桃花星: 'Đào hoa tinh',
  财库星: 'Tài khố tinh', 财富星: 'Tài phú tinh', 是非星: 'Thị phi tinh',
  印绶星: 'Ấn thụ tinh', 荫庇星: 'Ẩm bí tinh', 将帅星: 'Tướng soái tinh',
  变动星: 'Biến động tinh', 空宫: 'Cung không',
};

export function shierShenVi(name: string): string {
  return SHIER_SHEN_VI[name] ?? name;
}

export function traitLabel(k: string): string {
  return TRAIT_VI[k] ?? localizeZiweiText(k);
}

export function natureLabel(k: string): string {
  return NATURE_VI[k] ?? localizeZiweiText(k);
}

export function ganzhiLabel(stemIdx: number, branchIdx: number): string {
  const sh = '甲乙丙丁戊己庚辛壬癸'[stemIdx] ?? '';
  const bh = '子丑寅卯辰巳午未申酉戌亥'[branchIdx] ?? '';
  const sv = STEM_VI[stemIdx] ?? sh;
  const bv = BRANCH_VI[branchIdx] ?? bh;
  return `${sv} ${bv} (${sh}${bh})`;
}

export function brightnessVi(raw: string): string {
  const map: Record<string, string> = {
    庙: 'Miếu', 旺: 'Vượng', 得: 'Đắc', 利: 'Lợi', 平: 'Bình', 不: 'Bất', 陷: 'Hãm',
  };
  return map[raw] ?? raw;
}

export function patternNameVi(name: string): string {
  return patternLabel(name, false);
}

export function patternDescVi(name: string, fallback: string): string {
  return patternDescription(name, fallback);
}

/**
 * Chú thích / chuẩn hoá luận giải AI.
 * - Bảo vệ ngoặc sẵn có để không biến 「Tử Vi（紫微）」 thành 「Tử Vi（Tử Vi）」.
 * - Chỉ giữ (chữ Hán) khi nội dung ngoặc thật sự là Hán khác với bản Việt.
 * - Thống nhất ngoặc ASCII.
 */
export function glossHanTerms(text: string): string {
  if (!text) return text;
  const slots: string[] = [];
  const park = (inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return '';
    slots.push(trimmed);
    return `\u0000${slots.length - 1}\u0000`;
  };
  let out = text
    .replace(/（([^）]*)）/g, (_, inner: string) => park(inner))
    .replace(/\(([^)]*)\)/g, (_, inner: string) => park(inner));

  out = localizeZiweiText(out);

  out = out.replace(/\u0000(\d+)\u0000/g, (_full, idx: string, offset: number) => {
    const raw = slots[Number(idx)] ?? '';
    if (!raw) return '';
    const before = out.slice(Math.max(0, offset - 32), offset).trimEnd();
    // Nội dung ngoặc còn chữ Hán → giữ Hán (đây là chú thích đúng)
    if (/[\u4e00-\u9fff]/.test(raw)) {
      return ` (${raw})`;
    }
    // Ngoặc đã là Việt/Latin: bỏ nếu trùng thuật ngữ ngay trước
    if (before.endsWith(raw)) return '';
    const prevToken = before.split(/\s+/).pop() ?? '';
    if (prevToken === raw) return '';
    return ` (${raw})`;
  });

  out = out.replace(/（/g, '(').replace(/）/g, ')');
  out = out.replace(/\s+\(/g, ' (').replace(/\( +/g, '(').replace(/ +\)/g, ')');
  out = out.replace(/[ \t]{2,}/g, ' ');
  return out;
}
