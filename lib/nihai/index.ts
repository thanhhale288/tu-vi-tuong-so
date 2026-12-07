/**
 * Nghê Hải Hạ — Thiên Kỷ / Địa Kỷ / Nhân Kỷ — xuất khẩu tổng hợp
 *
 * Nghê Hải Hạ (1954-2012), người sáng lập Học viện Trung y Hán Đường (Hoa Kỳ),
 * bậc kỳ tài hiếm có của thời đại, kiêm thông "Mệnh, Tướng, Bốc, Sơn, Y" ngũ thuật.
 *
 * Hệ thống Tam Kỷ:
 *   Thiên Kỷ —— Thượng tri thiên văn (Tử Vi Đẩu Số, Kinh Dịch, Kham dư, suy mệnh, xem tướng mặt, trắc tự)
 *   Địa Kỷ —— Hạ tri địa lý (địa lý chí các nước, Phong thủy và quốc vận)
 *   Nhân Kỷ —— Trung tri nhân sự (châm cứu, Hoàng Đế Nội Kinh, Thần Nông Bản Thảo Kinh, Thương Hàn Luận, Kim Quỹ Yếu Lược)
 */

export * from './types';
export { TIANJI_MODULES, HEXAGRAMS, FENGSHUI_ENTRIES, TIANJI_EPISODES, TIANJI_QUOTES, TIANJI_STATS } from './tianji';
export { RENJI_MODULES, ACU_EXPERIENCES, TRANS_NEEDLING, HANTANG_FORMULAS, CLASSIC_FORMULAS, RENJI_STATS } from './renji';
export { DIJI_MODULES, DIJI_STATS } from './diji';

/** Tiểu sử đầy đủ của Nghê Hải Hạ */
export const NI_HAIXIA_BIO = {
  name: 'Nghê Hải Hạ',
  nameVariant: 'Nghê Hải Hạ (dị thể 倪海夏)',
  alias: 'Phạm Vũ Long',
  birth: '01/01/1954',
  death: '31/01/2012',
  birthPlace: 'Đài Bắc',
  ancestry: 'Thụy An, Chiết Giang',
  family: 'Bảy anh chị em, thứ năm',
  education: 'Khoa Chính trị, Đại học Đông Ngô (Soochow)',
  title: 'Người sáng lập Học viện Trung y Hán Đường (Hoa Kỳ)',
  titles: [
    'Bậc kỳ tài kiêm thông ngũ thuật Mệnh, Tướng, Bốc, Sơn, Y',
    'Viện trưởng Học viện Trung y Hán Đường (Hoa Kỳ)',
    'Giáo sư hướng dẫn tiến sĩ tại Đại học Trung y dược California (Hoa Kỳ)',
    'Ủy viên cao nhất của Ủy ban Trung y thuộc Sở Y tế bang Florida (2000-2003)',
    'Ủy viên và Phó chủ tịch Ủy ban Châm cứu bang Florida',
    'Người kế thừa hiện đại của Kinh phương phái',
    'Người sáng lập hệ thống giảng dạy Thiên Kỷ và Nhân Kỷ',
    'Người nhận giải Hoa kiều xuất sắc hải ngoại',
  ],
  /** Sư thừa */
  teachers: [
    { name: 'Chu Tả Vũ', background: 'Danh y bốn đời gia truyền ở Bắc Kinh, sau năm 1949 chuyển sang Đài Loan', subject: 'Châm cứu', period: '1977-1981' },
    { name: 'Từ Tế Dân', background: 'Danh y Thượng Hải, quê Giang Tô', subject: 'Châm cứu', period: 'Thập niên 1970' },
    { name: 'Truyền thừa của Khương Tá Cảnh', background: 'Kinh phương gia theo học Tào Dĩnh Phủ', subject: 'Kinh phương', period: 'Thời kỳ học việc ở tiệm thuốc Đông y tại Cơ Long' },
  ],
  /** Lý niệm cốt lõi */
  corePhilosophy: [
    'Đại đạo chí giản — phi tinh bay tới bay lui quá phức tạp, không làm theo lối đó',
    'Cung Mệnh là gốc, tam phương làm dụng',
    'Nhân sự nỗ lực + điều chỉnh địa lý > vận mệnh tiên thiên (2/3 > 1/3)',
    'Trung y là y học vật lý, phân tích cơ thể người từ góc độ vật lý',
    'Biện chứng không biện bệnh — Trung y xem chứng hình chứ không xem tên bệnh',
    'Kinh phương một thang biết, hai thang khỏi',
    'Không muốn văn hóa Trung Hoa thất truyền, nên đã dạy rất nhiều học trò',
    'Xem số mệnh chính là một triết học bàn về quả',
    'Văn tự chỉ là chiếc thuyền, chân lý mới là bờ bên kia',
  ],
  /** Đại sự ký cuộc đời */
  timeline: [
    { year: '1954', event: 'Sinh ra tại Đài Bắc, quê gốc Thụy An, Chiết Giang' },
    { year: 'Thập niên 1970', event: 'Thời trung học dùng Y Tông Kim Giám chữa khỏi chứng đau bụng kinh cho chị hai, lập chí học y' },
    { year: '1977-1981', event: 'Theo y sư Chu Tả Vũ học châm cứu' },
    { year: '1978', event: 'Nhập ngũ tại Cục Quân y Mã Tổ, được tôn xưng "Thần y Mã Tổ", khi mới 24 tuổi' },
    { year: '1979', event: 'Sau khi xuất ngũ, lấy hóa danh "Phạm Vũ Long" bắt đầu nghề xem số mệnh, xem tướng' },
    { year: '1980', event: 'Di dân sang Hoa Kỳ' },
    { year: '1988', event: 'Mở "Lớp Thiên văn Địa lý" ở đường Kim Sơn Nam, Đài Bắc, truyền dạy Tử Vi Đẩu Số và Phong thủy Dương trạch' },
    { year: '1991', event: 'Trở thành châm cứu sư đăng ký của bang Florida, Hoa Kỳ' },
    { year: '1993', event: 'Chọn đất xây Học viện Trung y Hán Đường tại Merritt Island, Florida' },
    { year: '1994', event: 'Hoàn thành thu hình loạt trước tác "Thiên Kỷ", gồm 24 tập' },
    { year: '1995', event: 'Sáng lập Học viện Trung y Hán Đường' },
    { year: '2000-2003', event: 'Giữ chức ủy viên cao nhất Ủy ban Trung y thuộc Sở Y tế bang Florida' },
    { year: '2004', event: 'Mở lớp giảng dạy Trung y "Nhân Kỷ" tại Đài Bắc' },
    { year: '2005', event: 'Phát hành loạt DVD giảng dạy "Nhân Kỷ"' },
    { year: '2007', event: 'Bắt đầu viết "Địa Kỷ"' },
    { year: '2010', event: 'Thành lập Phòng khám Trung y Kinh phương Hán Đường tại Đài Bắc; được mời giảng cả ngày tại Phù Dương luận đàn lần thứ ba' },
    { year: '2011', event: 'Thành lập Trung y quán Kinh phương Hán Đường tại Thâm Quyến' },
    { year: '2012', event: 'Ngày 31/01 qua đời tại Đài Bắc vì suy tim phổi, hưởng dương 59 tuổi' },
  ],
  /** Hệ thống trước tác */
  publications: {
    originalBooks8: ['Hoàng Đế Nội Kinh Tố Vấn', 'Hoàng Đế Nội Kinh', 'Thần Nông Bản Thảo Kinh', 'Châm cứu', 'Thương Hàn Luận', 'Kim Quỹ', 'Nhân Gian Đạo', 'Thiên Cơ Đạo · Địa Mạch Đạo'],
    totalBooks: '26-44 cuốn (gồm giáo trình chú giải, toàn tập y án, tinh giải huyệt vị, v.v.)',
    hantangFormulas: '100 phương Hán Đường',
    classicFormulas: '259 phương kinh điển',
    medicalCases: 'Toàn tập y án gồm 7 cuốn',
    totalVideoHours: 'Hơn 200 giờ',
  },
  /** Hệ thống Tam Kỷ */
  sanJi: {
    tianji: {
      name: 'Thiên Kỷ',
      meaning: 'Thượng tri thiên văn',
      content: 'Tử Vi Đẩu Số, 64 quẻ Kinh Dịch, Kham dư học, Suy mệnh học, Tướng mặt học, Trắc tự thuật',
      recordYear: 1994,
      episodes: 24,
      hdEpisodes: 83,
      hoursPerEpisode: 2,
      totalHours: 48,
      books: ['Thiên Cơ Đạo', 'Nhân Gian Đạo', 'Địa Mạch Đạo', 'Dịch đồ 64 quẻ'],
      schools: ['Tam Hợp phái (Tử Vi Đẩu Số)', 'Tượng Số phái (Kinh Dịch)', 'Cửu Tinh phái (Kham dư)', 'Hà Lạc Số Lý phái (Suy mệnh)'],
      structure: 'Một giờ đầu giảng mệnh học, một giờ sau giảng Kinh Dịch',
    },
    renji: {
      name: 'Nhân Kỷ',
      meaning: 'Trung tri nhân sự',
      content: 'Châm Cứu Đại Thành (44 tập), Hoàng Đế Nội Kinh (20 tập), Thần Nông Bản Thảo Kinh (46 tập), Thương Hàn Luận, Kim Quỹ Yếu Lược (20 tập)',
      completionYear: '2004-2005',
      totalLessons: 'Hơn 150 tập',
      learningOrder: 'Châm cứu → Hoàng Đế Nội Kinh → Thần Nông Bản Thảo Kinh → Thương Hàn Luận → Kim Quỹ Yếu Lược',
      acuExperience: 215,
      transNeedling: 31,
      hantangFormulas: 100,
    },
    diji: {
      name: 'Địa Kỷ',
      meaning: 'Hạ tri địa lý',
      content: 'Địa lý chí các nước (chưa hoàn thành)',
      status: 'Sự nghiệp dang dở của Nghê sư',
      note: 'Vốn dự định viết sau tuổi 60, qua đời năm 2012',
      startYear: 2007,
      existingContent: 'Phần Kham dư học trong khóa Thiên Kỷ + di cảo do hậu nhân chỉnh lý',
    },
  },
  /** Đặc điểm nhân cách */
  personality: {
    readingStyle: 'Đoán thẳng như đinh đóng cột, không chừa đường lui',
    musicTaste: 'Yêu thích nhất bản "Hotel California" của ban nhạc Eagles',
    lifeSkills: 'Nấu ăn, giặt giũ việc gì cũng giỏi, tài làm bột mì được ai cũng khen',
    workAttitude: 'Đầu giường quanh năm để sẵn giấy bút; gặp bệnh nan y thì khấn nguyện với tiên sư',
    sleep: 'Nhiều năm liền ngủ ban đêm không đủ ba tiếng',
    patientReviews: 'Thường được bệnh nhân Mỹ gọi là "hy vọng cuối cùng" (The last hope)',
  },
  /** Tiêu chuẩn chọn người truyền thừa */
  discipleStandards: [
    'Tâm tính tốt',
    'Cá tính mạnh',
    'Chính kiến vững',
    'Óc quan sát nhạy bén',
    'Dám phê phán lý thuyết sai lầm',
  ],
};

/** Điều hướng Tam Kỷ */
export const SANJI_CATEGORIES = [
  { key: 'tianji' as const, name: 'Thiên Kỷ', nameEn: 'Tian Ji', icon: '⊙', meaning: 'Thượng tri thiên văn', color: '#d4a843', href: '/tianji' },
  { key: 'diji' as const, name: 'Địa Kỷ', nameEn: 'Di Ji', icon: '⊞', meaning: 'Hạ tri địa lý', color: '#6b8a5e', href: '/diji' },
  { key: 'renji' as const, name: 'Nhân Kỷ', nameEn: 'Ren Ji', icon: '⊕', meaning: 'Trung tri nhân sự', color: '#8b6b9e', href: '/renji' },
] as const;
