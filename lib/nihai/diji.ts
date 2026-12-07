/**
 * Địa Kỷ — cơ sở dữ liệu hệ thống địa lý Phong thủy của Nghê Hải Hạ
 *
 * "Hạ tri địa lý" — Địa Kỷ là sự nghiên cứu có hệ thống về địa lý chí.
 * Nghê Hải Hạ vốn dự định sau tuổi 60 sẽ viết sách, vận dụng kiến thức thiên văn địa lý
 * cùng nền tảng y học để biên soạn lại địa lý chí của các nước, nghiên cứu mối quan hệ
 * giữa tính cách dân tộc, vật sản và Phong thủy địa lý của mỗi quốc gia.
 *
 * Nghê sư qua đời năm 2012, Địa Kỷ chưa kịp hoàn thành, trở thành "sự nghiệp dang dở của Nghê sư".
 * Nội dung hiện có đến từ phần Kham dư học trong khóa Thiên Kỷ cùng di cảo do hậu học chỉnh lý.
 */

import type { NiModule } from './types';

// ─── Các mô-đun Địa Kỷ ────────────────────────────────────────────
export const DIJI_MODULES: NiModule[] = [
  {
    id: 'dj-guojiadili',
    category: 'diji',
    name: 'Địa lý chí các nước',
    nameEn: 'National Geography',
    subtitle: 'Sự nghiệp dang dở của Nghê sư · Nghiên cứu di cảo',
    description: 'Nghê sư dự định dùng kiến thức Phong thủy địa lý để giải mã ảnh hưởng của môi trường địa lý mỗi nước đối với tính cách dân tộc, tài nguyên vật sản và vận hưng suy của quốc gia. Đây là tâm nguyện lớn Nghê sư chưa kịp hoàn thành.',
    details: [
      'Địa Kỷ là phần được dự định hoàn thành sau cùng trong ba bộ trước tác của Nghê Hải Hạ, vốn định bắt đầu viết sau tuổi 60.',
      'Ý tưởng cốt lõi là dùng kiến thức Phong thủy địa lý để biên soạn lại địa lý chí các nước, đưa Kham dư học truyền thống áp dụng ở tầm vĩ mô cấp quốc gia.',
      'Hướng nghiên cứu gồm: vị trí địa lý của quốc gia, ảnh hưởng của núi sông đối với việc hình thành tính cách dân tộc, mối quan hệ giữa vật sản tài nguyên với cách cục Phong thủy, và sự liên hệ giữa thịnh suy lịch sử với biến thiên địa lý.',
      'Nghê sư qua đời năm 2012, Địa Kỷ chỉ để lại ý tưởng ban đầu và nền tảng lý luận Kham dư học trong khóa Thiên Kỷ. Những tia sáng tư tưởng quý giá này đáng để hậu bối chỉnh lý và truyền thừa.',
    ],
    references: [
      'Nghê Hải Hạ, "Thiên Kỷ" — phần Kham dư học',
      'Ý tưởng về địa lý chí trong các buổi giảng của Nghê Hải Hạ',
    ],
    keywords: ['Địa Kỷ', 'Địa lý quốc gia', 'Phong thủy', 'Địa lý chí', 'Quốc vận', 'Vật sản', 'Tính cách dân tộc', 'Kham dư'],
    icon: '⊞',
    status: 'preview',
    order: 1,
    slug: 'geography',
    chapters: [
      {
        id: 'dj-dl-01',
        title: 'Ý tưởng Địa Kỷ',
        subtitle: 'Tâm nguyện và bản vẽ của Nghê sư',
        description: 'Ý tưởng tổng thể của Nghê sư về Địa Kỷ — dùng kiến thức Phong thủy địa lý để giải mã vận mệnh quốc gia.',
        keyPoints: [
          'Dự định viết sau tuổi 60 (Nghê sư sinh năm 1954)',
          'Kết hợp kiến thức thiên văn địa lý với nền tảng y học',
          'Biên soạn lại địa lý chí các nước',
          'Nghiên cứu mối quan hệ giữa tính cách dân tộc, vật sản và Phong thủy địa lý',
        ],
        quotes: ['Tôi muốn sau tuổi sáu mươi, vận dụng kiến thức thiên văn địa lý và nền tảng y học của mình để viết lại địa lý chí'],
        order: 1,
      },
      {
        id: 'dj-dl-02',
        title: 'Địa lý và tính cách dân tộc',
        subtitle: 'Một phương thủy thổ nuôi một phương người',
        description: 'Môi trường địa lý khác nhau đã định hình tính cách dân tộc và đặc trưng văn hóa khác nhau như thế nào.',
        keyPoints: [
          'Khác biệt tính cách giữa dân tộc miền núi và dân tộc đồng bằng',
          'Ảnh hưởng của hệ thống sông ngòi đối với nền văn minh nông nghiệp',
          'Mối quan hệ giữa đới khí hậu với thể chất và tính cách con người',
          'Nơi phong thủy tốt ắt có người hiền tài xuất hiện',
        ],
        order: 2,
      },
    ],
  },
  {
    id: 'dj-kanyu-theory',
    category: 'diji',
    name: 'Cơ sở lý luận Kham dư',
    nameEn: 'Feng Shui Theory',
    subtitle: 'Kham dư học trong Thiên Kỷ · Chỉnh lý lý luận',
    description: 'Chỉnh lý từ phần lý luận Kham dư học trong khóa Thiên Kỷ, làm nền tảng lý luận cho Địa Kỷ. Gồm các lý luận cốt lõi như Loan đầu học, Lý khí học, Dương trạch học.',
    details: [
      'Dù Địa Kỷ chưa thành sách độc lập, khóa Thiên Kỷ đã chứa nội dung lý luận Kham dư học rất phong phú.',
      'Những lý luận này là khung nền của Địa Kỷ, bao quát phương pháp phân tích Phong thủy từ vi mô (nhà ở) đến vĩ mô (thành phố, quốc gia).',
      'Nghê sư theo Cửu Tinh phái (dòng Dương Cứu Bần), coi trọng cả Loan đầu lẫn Lý khí.',
      'Phần nội dung này có thể xem là "dự bị lý luận" của Địa Kỷ, cung cấp phương pháp luận cho việc nghiên cứu địa lý chí các nước về sau.',
    ],
    school: 'Cửu Tinh phái (dòng Dương Cứu Bần)',
    references: [
      'Nghê Hải Hạ, "Thiên Kỷ · Địa Mạch Đạo"',
      'Điển tịch Phong thủy của Dương Cứu Bần',
    ],
    keywords: ['Kham dư', 'Lý luận Phong thủy', 'Loan đầu', 'Lý khí', 'Cửu Tinh phái', 'Dương Cứu Bần', 'Dương trạch', 'Âm trạch'],
    icon: '◫',
    status: 'active',
    order: 2,
    slug: 'kanyu-theory',
    chapters: [
      {
        id: 'dj-kt-01',
        title: 'Loan đầu học',
        subtitle: 'Xét đoán hình núi thế nước',
        description: 'Quan sát địa mạo tự nhiên như hình dáng, hướng chạy của núi và dòng chảy của nước để xét đoán cát hung Phong thủy.',
        keyPoints: [
          'Long mạch: thế đi của mạch núi và khí mạch',
          'Huyệt vị: vị trí tốt nhất để tàng phong tụ khí',
          'Sa thủ: thế núi ôm bọc hai bên huyệt',
          'Thủy khẩu: phương vị nước vào và nước ra',
        ],
        order: 1,
      },
      {
        id: 'dj-kt-02',
        title: 'Lý khí học',
        subtitle: 'Suy tính cát hung theo phương vị',
        description: 'Dùng la bàn đo phương vị, kết hợp các lý luận như Cửu tinh phi bố, Bát sát Hoàng tuyền để suy tính cát hung.',
        keyPoints: [
          'Cách sử dụng la bàn',
          'Nguyên lý Cửu tinh phi bố',
          'Các phương vị kiêng kỵ của Bát sát Hoàng tuyền',
          'Các phương vị tốt lành của Tam cát lục tú',
        ],
        order: 2,
      },
      {
        id: 'dj-kt-03',
        title: 'Ứng dụng Dương trạch',
        subtitle: 'Thực hành Phong thủy cho môi trường cư trú',
        description: 'Phương pháp thực tế đưa lý luận Kham dư vào việc chọn và bố trí nhà ở.',
        keyPoints: [
          'Nguyên tắc chọn tọa hướng nhà',
          'Bố trí phương vị các khu chức năng trong nhà',
          'Xét đoán cát hung của môi trường xung quanh',
          'Phương pháp hóa giải phong thủy xấu',
        ],
        order: 3,
      },
    ],
  },
  {
    id: 'dj-yigao',
    category: 'diji',
    name: 'Di cảo và hậu học',
    nameEn: 'Legacy & Continuation',
    subtitle: 'Hậu bối bổ chú · Lửa truyền đời đời',
    description: 'Chỉnh lý những lời giảng rải rác của Nghê sư về Địa Kỷ, phần nghiên cứu bổ chú của học trò hậu bối, cùng sự mở rộng hiện đại của tư tưởng Địa Kỷ.',
    details: [
      'Tuy Nghê sư chưa hoàn thành chuyên khảo về Địa Kỷ, nhưng trong khóa Thiên Kỷ và nhiều dịp khác, Nghê sư đã nhiều lần nhắc đến ý tưởng và các điểm chính của Địa Kỷ.',
      'Học trò hậu bối và các nhà nghiên cứu đã căn cứ vào lời giảng và di cảo của Nghê sư để chỉnh lý và bổ chú ở một mức độ nhất định.',
      'Tư tưởng Địa Kỷ có giá trị tham khảo quan trọng trong nghiên cứu Phong thủy hiện đại, quy hoạch đô thị, khoa học môi trường và các lĩnh vực khác.',
      'Mô-đun này nhằm thu thập, chỉnh lý toàn bộ tư liệu rải rác liên quan đến Địa Kỷ, làm nền tảng cho nghiên cứu về sau.',
    ],
    references: [
      'Ghi chép các buổi giảng của Nghê Hải Hạ',
      'Ghi chép và nghiên cứu của học trò hậu bối',
    ],
    keywords: ['Di cảo', 'Hậu học', 'Bổ chú', 'Truyền thừa', 'Ứng dụng hiện đại'],
    icon: '⊟',
    status: 'coming',
    order: 3,
    slug: 'legacy',
    chapters: [
      {
        id: 'dj-yg-01',
        title: 'Ngữ lục Địa Kỷ của Nghê sư',
        subtitle: 'Tư tưởng Địa Kỷ rải rác trong các khóa giảng',
        description: 'Trích lục những luận thuật quan trọng của Nghê sư về Địa Kỷ từ các khóa Thiên Kỷ, Nhân Kỷ.',
        keyPoints: [
          'Động cơ sáng tác và kế hoạch của Địa Kỷ',
          'Quan sát về môi trường địa lý các nước',
          'Luận thuật về mối quan hệ giữa Phong thủy và quốc vận',
          'Mối liên hệ giữa Địa Kỷ với Thiên Kỷ và Nhân Kỷ',
        ],
        quotes: [
          'Nỗ lực của con người cộng với điều chỉnh về địa lý, nhất định lớn hơn vận mệnh tiên thiên',
          '2/3 lớn hơn 1/3 — nhân sự + địa lý = 2/3, vận mệnh tiên thiên = 1/3',
        ],
        order: 1,
      },
    ],
  },
];

// ─── Thống kê ────────────────────────────────────────────────
export const DIJI_STATS = {
  totalModules: DIJI_MODULES.length,
  totalChapters: DIJI_MODULES.reduce((sum, m) => sum + m.chapters.length, 0),
  status: 'Sự nghiệp dang dở của Nghê sư · Hậu bối tiếp tục chỉnh lý',
  note: 'Nghê Hải Hạ vốn dự định sau tuổi 60 sẽ viết Địa Kỷ, nhưng qua đời năm 2012; Địa Kỷ chỉ còn lại ý tưởng và nền tảng lý luận',
};
