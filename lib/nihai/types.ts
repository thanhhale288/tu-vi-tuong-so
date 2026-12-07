/**
 * Nghê Hải Hạ — Thiên Kỷ / Địa Kỷ / Nhân Kỷ — định nghĩa kiểu dùng chung
 */

/** Phân loại Tam Kỷ */
export type SanJiCategory = 'tianji' | 'diji' | 'renji';

/** Khóa học / mô-đun */
export interface NiModule {
  id: string;
  category: SanJiCategory;
  /** Tên tiếng Trung (đã Việt hóa theo âm Hán Việt) */
  name: string;
  /** Tên tiếng Anh */
  nameEn: string;
  /** Phụ đề ngắn */
  subtitle: string;
  /** Mô tả ngắn */
  description: string;
  /** Giới thiệu chi tiết (nhiều đoạn) */
  details: string[];
  /** Học phái */
  school?: string;
  /** Thông tin số buổi học */
  lessons?: string;
  /** Thư mục tham khảo */
  references: string[];
  /** Khái niệm cốt lõi / từ khóa */
  keywords: string[];
  /** Ký tự biểu tượng */
  icon: string;
  /** Trạng thái */
  status: 'active' | 'preview' | 'coming';
  /** Trọng số sắp xếp */
  order: number;
  /** Slug định tuyến */
  slug: string;
  /** Các chương con */
  chapters: NiChapter[];
}

/** Chương */
export interface NiChapter {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  /** Điểm cốt lõi */
  keyPoints: string[];
  /** Ngữ lục của Nghê sư */
  quotes?: string[];
  /** Thứ tự */
  order: number;
}

/** Sáu mươi tư quẻ Kinh Dịch */
export interface Hexagram {
  number: number;
  name: string;
  /** Mô tả quẻ, ví dụ "Thiên Trạch Lý" */
  composition: string;
  /** Quẻ trên (thượng quái) */
  upper: string;
  /** Quẻ dưới (hạ quái) */
  lower: string;
  /** Điểm chính của quẻ từ */
  meaning: string;
  /** Điểm chính Nghê sư giảng giải */
  niInterpretation: string;
  /** Yếu quyết đoán sự */
  divination: string;
}

/** Mục Kham dư */
export interface FengShuiEntry {
  id: string;
  title: string;
  category: 'yangzhai' | 'yinzhai' | 'theory';
  description: string;
  keyPoints: string[];
}

/** Mục Đông y trong Nhân Kỷ */
export interface MedicalEntry {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  keyPoints: string[];
  relatedHerbs?: string[];
  relatedAcupoints?: string[];
}

/** Huyệt vị kinh nghiệm châm cứu */
export interface AcuExperience {
  id: number;
  /** Chứng trạng / bệnh */
  condition: string;
  /** Tổ hợp huyệt vị */
  acupoints: string;
  /** Phân loại */
  category: string;
  /** Ghi chú bổ sung */
  note?: string;
}

/** Phép thấu châm thấu huyệt */
export interface TransNeedling {
  id: number;
  /** Tổ hợp thấu huyệt: A thấu B */
  combo: string;
  /** Triệu chứng điều trị */
  indication: string;
  /** Huyệt phối hợp */
  supporting?: string;
  /** Nguồn */
  source: string;
}

/** Phương tễ Hán Đường */
export interface HantangFormula {
  id: number;
  /** Tên phương (vd "Bạch Đới Hoàn", "Đại Vũ Hoàn") */
  name: string;
  /** Bệnh chủ trị */
  indication: string;
  /** Lý luận cốt lõi (một câu) */
  theory?: string;
  /** Thành phần chính (phần công khai) */
  ingredients?: string;
}

/** Kinh phương cổ điển */
export interface ClassicFormula {
  id: string;
  /** Tên phương */
  name: string;
  /** Xuất xứ */
  source: string;
  /** Vị thuốc cấu thành */
  composition: string;
  /** Chủ trị */
  indication: string;
  /** Điểm chính về cách dùng của Nghê sư */
  niUsage?: string;
}

/** Cấu trúc các tập khóa Thiên Kỷ */
export interface TianjiEpisode {
  /** Số hiệu DVD 1-24 */
  dvd: number;
  /** Chủ đề nửa đầu */
  firstHalf: string;
  /** Chủ đề nửa sau */
  secondHalf: string;
  /** Nội dung then chốt */
  highlights: string[];
}
