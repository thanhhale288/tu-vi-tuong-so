/** Nhãn chủ đề knowledge + tóm tắt 14 chính tinh (lớp hiển thị). */

export const TOPIC_LABEL_VI: Record<string, string> = {
  overview: 'Tổng quan mệnh cách',
  personality: 'Tính cách',
  love: 'Tình cảm hôn nhân',
  career: 'Sự nghiệp nghề nghiệp',
  wealth: 'Tài vận',
  health: 'Sức khỏe',
  family: 'Huynh đệ hợp tác',
  children: 'Duyên tử nữ',
  move: 'Thiên di xuất ngoại',
  friends: 'Nhân tế quý nhân',
  home: 'Điền trạch bất động sản',
  spirit: 'Tinh thần phúc đức',
  parents: 'Phụ mẫu trưởng bối',
};

export const STAR_BRIEF_VI: Record<string, string> = {
  紫微: 'Tử Vi là đế tinh, chủ tôn quý, hóa khí vi tôn. Tại Mệnh có khí lãnh đạo, hợp nền tảng lớn vị trí cao.',
  天机: 'Thiên Cơ là trí tuệ tinh, chủ thiện biến linh hoạt, hóa khí vi thiện. Tại Mệnh thông minh cơ biến, hợp phụ tá hoạch định.',
  太阳: 'Thái Dương là nam quý tinh, chủ danh dự công vụ, hóa khí vi quý. Tại Mệnh quang minh lỗi lạc, hợp công chức danh tiếng.',
  武曲: 'Vũ Khúc là tài tinh, chủ cương nghị quả quyết, hóa khí vi tài. Tại Mệnh lý tài mạnh, hợp thực nghiệp tài chính.',
  天同: 'Thiên Đồng là phúc tinh, chủ ôn hòa hưởng lạc, hóa khí vi phúc. Tại Mệnh tính tình ôn hòa, có phúc khí.',
  廉贞: 'Liêm Trinh là thứ đào hoa, văn võ kiêm bị, hóa khí vi tù. Tại Mệnh đa tài đa nghệ, tình cảm phong phú.',
  天府: 'Thiên Phủ là Nam Đế thủ tài, chủ ổn trọng bảo thủ, hóa khí vi lệnh. Tại Mệnh phẩm hạnh đoan chính, giỏi giữ tài khố.',
  太阴: 'Thái Âm là nguyệt quý tinh, chủ điền trạch phú quý, hóa khí vi phú. Tại Mệnh tình cảm tế nhị, nữ mệnh rất cát.',
  贪狼: 'Tham Lang là đào hoa dục vọng tinh, đa tài đa giao tế, hóa khí vi đào hoa. Tại Mệnh đa tài nghệ, mạng lưới rộng.',
  巨门: 'Cự Môn là thị phi khẩu tài tinh, chủ biện luận truyền thông, hóa khí vi ám. Tại Mệnh khẩu tài tốt, hợp luật sư giáo viên.',
  天相: 'Thiên Tướng là ấn tinh phụ tá, chủ trung hậu thật thà, hóa khí vi ấn. Tại Mệnh đoan chính, hợp hành chính pháp vụ.',
  天梁: 'Thiên Lương là lão nhân / ấm tinh, hay hóa hung thành cát, hóa khí vi ấm. Tại Mệnh từ bi, hợp luật y.',
  七杀: 'Thất Sát là tướng tinh, chủ cô độc quả quyết mạo hiểm, hóa khí vi túc sát. Tại Mệnh cương nghị, hợp quân cảnh khởi nghiệp.',
  破军: 'Phá Quân là phá hoại đổi mới tinh, chủ lục thân duyên mỏng, hóa khí vi hao. Tại Mệnh khai phá biến động, hợp kỹ thuật chuyên môn.',
};

export function topicLabel(key: string): string {
  return TOPIC_LABEL_VI[key] ?? key;
}
