/** Bản dịch UI + thuật ngữ Tử Vi (giữ Hán + chú thích Việt). */

export const VI = {
  site: {
    title: 'Tử Vi Đẩu Số · Lá số',
    description:
      'Xếp đĩa Tử Vi theo hệ Nghi Hạ Hạ (Thiên Kỷ). Nhập ngày giờ sinh để xem lá số cho bản thân hoặc người khác.',
    keywords: 'tử vi, tử vi đẩu số, lá số, xếp đĩa, Nghi Hạ Hạ',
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
    monthOpt: (m: number) => `Tháng ${m}`,
    dayOpt: (d: number) => `Ngày ${d}`,
    location: 'Nơi sinh (hiệu chỉnh giờ mặt trời thật)',
    province: 'Tỉnh / thành',
    city: 'Quận / huyện',
    cityFirst: 'Chọn tỉnh trước',
    pickCity: '(chọn quận/huyện)',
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
  官禄宫: 'Quan lộc',
  田宅宫: 'Điền trạch',
  福德宫: 'Phúc đức',
  父母宫: 'Phụ mẫu',
};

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
  水二局: 'Thủy nhị cục',
  木三局: 'Mộc tam cục',
  金四局: 'Kim tứ cục',
  土五局: 'Thổ ngũ cục',
  火六局: 'Hỏa lục cục',
};

export function palaceLabel(name: string, withHan = true): string {
  const vi = PALACE_VI[name] ?? name.replace(/宫$/, '');
  if (!withHan) return vi;
  const short = name.replace(/宫$/, '');
  return vi === short ? name : `${vi} (${short})`;
}

export function palaceShort(name: string): string {
  return PALACE_VI[name] ?? name.replace(/宫$/, '');
}

export function juLabel(name: string): string {
  return JU_VI[name] ?? name;
}

export function siHuaLabel(sh: string): string {
  return SIHUA_VI[sh] ?? sh;
}
