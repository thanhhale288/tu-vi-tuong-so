/**
 * Bảng tra cách cục (格局) — lớp hiển thị Hán Việt.
 * Không sửa lib/ziwei/patterns*.ts (khoá + 注文 cổ văn giữ nguyên).
 */

import { localizeZiweiText, starShort } from './vi-stars';

export type PatternVi = { name: string; description: string };

/** Tên cách cục + mô tả tiếng Việt (ưu tiên nhóm hay xuất hiện trong detectPatterns). */
export const PATTERN_VI: Record<string, PatternVi> = {
  君臣庆会: {
    name: 'Quân Thần Khánh Hội',
    description:
      'Tử Vi nhập Mệnh, Tả Phụ Hữu Bật đồng hội — đế vương được hiền thần phò trợ, chủ đại phú đại quý, mệnh thống ngự. Đời có quý nhân không dứt, nên đi chính thương cao vị, lãnh đạo liên giới.',
  },
  紫府同宫: {
    name: 'Tử Phủ Đồng Cung',
    description:
      'Tử Vi Thiên Phủ đồng cung — song đế hội chiếu, tài quan song mỹ, chủ ổn trọng có uy, thích hợp quản trị và tích lũy lâu dài.',
  },
  府相朝垣: {
    name: 'Phủ Tướng Triều Viên',
    description:
      'Thiên Phủ Thiên Tướng phân thủ Mệnh cung tam phương tứ chính, văn võ kiêm tế, quyền ấn song huy — đời no ấm, địa vị cao. Cổ thư: «Phủ Tướng triều viên thiên chung thực lộc».',
  },
  阳梁昌禄: {
    name: 'Dương Lương Xương Lộc',
    description:
      'Thái Dương, Thiên Lương, Văn Xương, Lộc Tồn tứ tinh hội Mệnh tam phương — «khoa cử chi tinh», chủ thanh quý hiển đạt, thi vận tốt, hợp học thuật, văn giáo, nghiên cứu.',
  },
  火贪格: {
    name: 'Hỏa Tham Cách',
    description:
      'Tham Lang gặp Hỏa Tinh đồng cung hoặc tam phương — chủ đột phát hoành tài, cơ hội đến nhanh. Cổ thư: «Tham Lang ngộ Hỏa Linh, tất phát hoành tài»; nên biết dừng đúng lúc.',
  },
  铃贪格: {
    name: 'Linh Tham Cách',
    description:
      'Tham Lang gặp Linh Tinh đồng cung hoặc tam phương — chủ đột phát hoành tài, cơ hội đến nhanh. Cần thận trọng giữ thành quả, tránh tiêu tán.',
  },
  武贪格: {
    name: 'Vũ Tham Cách',
    description:
      'Vũ Khúc Tham Lang hội Mệnh — tài tinh gặp đào hoa dục vọng. Cổ thư: «Vũ Tham bất phát thiếu niên nhân» — sau ba mươi mới dày công phát. Hợp tài chính, đầu cơ, bán hàng, giải trí.',
  },
  杀破狼: {
    name: 'Sát Phá Lang',
    description:
      'Thất Sát, Phá Quân, Tham Lang tam tinh hội Mệnh — mệnh khai phá xông pha, đời nhiều biến động. Hợp khởi nghiệp, quân cảnh, kinh doanh; trung niên mới ổn định thủ thành.',
  },
  机月同梁: {
    name: 'Cơ Nguyệt Đồng Lương',
    description:
      'Thiên Cơ Thái Âm Thiên Đồng Thiên Lương tứ tinh hội Mệnh / Thiên di / Tài / Quan — văn chất thông tuệ. Hợp công chức, học thuật, văn nghệ, y tế, dịch vụ; không hợp đầu cơ lớn.',
  },
  机月同梁三星会: {
    name: 'Cơ Nguyệt Đồng Lương tam tinh hội',
    description:
      'Cách đầy đủ cần đủ bốn sao; bản này chỉ hội đủ ba — sức giảm một bậc. Vẫn thiên văn chất, hợp ngành cần tích lũy ổn định.',
  },
  廉贞天相格: {
    name: 'Liêm Trinh Thiên Tướng Cách',
    description:
      'Liêm Trinh Thiên Tướng đồng cung — ấn thụ cách, chủ công chính thanh liêm. Hợp công chức, hành chính, pháp vụ. Sợ Kình Dương / Hóa Kỵ thì dễ quan phi.',
  },
  武曲七杀: {
    name: 'Vũ Khúc Thất Sát',
    description:
      'Vũ Khúc Thất Sát đồng cung — tướng tinh phối tài tinh, quả quyết cương nghị, lý tài mạnh. Hợp tài chính, quân cảnh, khởi nghiệp; kỵ gặp Hóa Kỵ sát tinh.',
  },
  天同天梁格: {
    name: 'Thiên Đồng Thiên Lương Cách',
    description:
      'Thiên Đồng Thiên Lương đồng cung — phúc tinh gặp ấm tinh, khoan hậu hay giúp người. Hợp y tế, giáo dục, tôn giáo, công ích; ôn hòa, khó thành đại phú đại quý.',
  },
  日月同宫: {
    name: 'Nhật Nguyệt Đồng Cung',
    description:
      'Thái Dương Thái Âm đồng cung — âm dương quân bình, văn võ kiêm bị. Duyên dị tính tốt, sự nghiệp thuận, danh tiếng xa; lực mạnh nhất ở Mùi cung.',
  },
  日月夹命: {
    name: 'Nhật Nguyệt Giáp Mệnh',
    description:
      'Thái Dương Thái Âm phân cư hai bên Mệnh cung giáp chiếu — quang minh lỗi lạc, đời có quý nhân. Nam chủ quan quý, nữ chủ vượng phu. Nhật Nguyệt không lạc hãm mới là chân giáp.',
  },
  巨日同宫: {
    name: 'Cự Nhật Đồng Cung',
    description:
      'Cự Môn Thái Dương đồng cung — Thái Dương hóa giải ám diệu Cự Môn, chủ lập nghiệp bằng khẩu tài, truyền thông, ngoại ngữ. Dần cung tốt; Thân cung lực giảm; sợ Cự Môn Hóa Kỵ.',
  },
  石中隐玉: {
    name: 'Thạch Trung Ẩn Ngọc',
    description:
      'Cự Môn tọa Mệnh Tý/Ngọ — ngoài bình thường, trong ẩn tài học. Thiếu niên trầm lặng, trung niên mới lộ quý khí. Cần Lộc/Quyền hoặc Văn Xương mới «đục đá thấy ngọc».',
  },
  明珠出海: {
    name: 'Minh Châu Xuất Hải',
    description:
      'Mệnh ở Mùi cung không, đối cung Sửu Nhật Nguyệt đồng huy củng chiếu. Xuất thân bình thường, hậu thiên nỗ lực xuất đầu; hợp viễn hành, học thuật hoặc vị trí cao trong tổ chức lớn.',
  },
  紫微入命: {
    name: 'Tử Vi nhập Mệnh',
    description:
      'Tử Vi độc tọa Mệnh — đế vương chi tinh, tự tôn, có khí lãnh đạo. Sợ «tại dã cô quân»: không có Tả Hữu phụ bật thì dễ cô cao, chuốc hủy báng.',
  },
  辅弼夹命: {
    name: 'Phụ Bật Giáp Mệnh',
    description:
      'Tả Phụ Hữu Bật giáp Mệnh — quý nhân tương trợ, phúc hậu. Hợp sĩ đồ, quản trị doanh nghiệp lớn. Cổ thư: «Tả Phụ Hữu Bật, chung thân phúc hậu».',
  },
  昌曲夹命: {
    name: 'Xương Khúc Giáp Mệnh',
    description:
      'Văn Xương Văn Khúc giáp Mệnh — thông minh tuấn tú, văn thái. Hợp văn giáo, học thuật, nghệ thuật, viết lách. Cổ thư: «Xương Khúc giáp Mệnh chủ khoa giáp».',
  },
  魁钺夹命: {
    name: 'Khôi Việt Giáp Mệnh',
    description:
      'Thiên Khôi Thiên Việt giáp Mệnh — nam xưng Thiên Ất, nữ xưng Ngọc Đường; đời có quý nhân đề bạt ở thi cử, cầu việc, thời khắc then chốt.',
  },
  双禄朝垣: {
    name: 'Song Lộc Triều Viên',
    description:
      'Hóa Lộc và Lộc Tồn đồng hội Mệnh tam phương tứ chính — tài nguyên dồi dào. Cổ thư: «Song Lộc triều viên, phú tỷ Đào Chu».',
  },
  三奇加会: {
    name: 'Tam Kỳ Gia Hội',
    description:
      'Hóa Lộc, Hóa Quyền, Hóa Khoa tam cát hóa hội Mệnh tam phương — công danh, tài phú, quý nhân tam toàn; một trong những cách cực cát của Tử Vi Đẩu Số.',
  },
  羊陀夹忌: {
    name: 'Dương Đà Giáp Kỵ',
    description:
      'Hóa Kỵ tọa Mệnh, hai bên Kình Dương Đà La giáp Mệnh. Cổ thư: «Dương Đà giáp Kỵ vi bại cục» — đời lao lực gập ghềnh; cần đức hạnh và thận trọng để hóa giải.',
  },
  火铃夹命: {
    name: 'Hỏa Linh Giáp Mệnh',
    description:
      'Hỏa Tinh Linh Tinh phân cư trước sau Mệnh cung giáp Mệnh — tính cấp, dễ xung động, đột phát sự cố. Cần luyện nhẫn nại, tránh quyết định hấp tấp.',
  },
  空劫夹命: {
    name: 'Không Kiếp Giáp Mệnh',
    description:
      'Địa Không Địa Kiếp giáp Mệnh — tài đến tài đi, tư tưởng thoát tục, dễ hướng tôn giáo triết học. Cổ thư: «Không Kiếp giáp Mệnh, tài bất tụ».',
  },
  廉杀羊: {
    name: 'Liêm Sát Dương',
    description:
      'Liêm Trinh, Thất Sát, Kình Dương hội chiếu Mệnh tam phương — tổ hợp cần đặc biệt thận trọng khi đại hạn/lưu niên kích hoạt: an toàn giao thông, hòa khí nhân tế, quyết định y tế tỉnh táo.',
  },
  巨火羊: {
    name: 'Cự Hỏa Dương',
    description:
      'Cự Môn, Hỏa Tinh, Kình Dương hội chiếu — dễ thẳng ngôn kích xung đột. Hướng tu dưỡng: diễn đạt ôn hòa, chủ động hóa giải đối lập, quản lý cảm xúc.',
  },
  铃昌陀武: {
    name: 'Linh Xương Đà Vũ',
    description:
      'Linh Tinh, Văn Xương, Đà La, Vũ Khúc tứ tinh hội — khi đại hạn/lưu niên kích hoạt nên xử lý quyết định lớn bằng lý trí, chú ý dao động cảm xúc, giữ ổn định đời sống.',
  },
  马头带箭: {
    name: 'Mã Đầu Đới Tiễn',
    description:
      'Kình Dương ở Ngọ cung tọa Mệnh — «Mã Đầu Đới Tiễn», cổ thư «uy trấn biên cương». Biểu tượng hành động quả quyết, cạnh tranh; cần cát tinh hội chiếu mới phát huy tối ưu.',
  },
  禄存守命: {
    name: 'Lộc Tồn thủ Mệnh',
    description: 'Lộc Tồn thủ Mệnh — tài lộc ổn định, thủ tài có dư, đời không thiếu áo cơm; thiên thủ thành hơn tiến thủ.',
  },
  禄存守身: {
    name: 'Lộc Tồn thủ Thân',
    description: 'Lộc Tồn thủ Thân cung — thân có lộc khí, hậu vận tài khí dần mở; chú trọng tích lũy và giữ thành quả.',
  },
  天马入命: {
    name: 'Thiên Mã nhập Mệnh',
    description: 'Thiên Mã nhập Mệnh — động trung cầu tài, thích biến động và viễn hành; gặp Lộc thì động trung sinh tài.',
  },
  天马在迁: {
    name: 'Thiên Mã tại Thiên di',
    description: 'Thiên Mã tại Thiên di — duyên bên ngoài mạnh, hợp xuất ngoại, công tác xa; động thì có cơ.',
  },
  化禄入财: {
    name: 'Hóa Lộc nhập Tài',
    description:
      'Hóa Lộc nhập Tài bạch cung — nguồn tài thông suốt, thu nhập ổn. Hóa Lộc là tượng «chính tài»; sao hóa Lộc chính là trục kiếm tiền. Phối Lộc Tồn hoặc Thiên Mã thì nguồn tài rộng hơn.',
  },
  化权入官: {
    name: 'Hóa Quyền nhập Quan',
    description:
      'Hóa Quyền nhập Quan lộc cung — sự nghiệp có lực nắm quyền, đảm đương một mình. Hóa Quyền là quyền lực và chấp hành; hợp quản trị hoặc chuyên gia kỹ thuật.',
  },
  辅弼同会: {
    name: 'Phụ Bật Đồng Hội',
    description:
      'Tả Phụ Hữu Bật đồng hội Mệnh tam phương — đời quý nhân không dứt, nhân duyên tốt. Hợp lãnh đạo và làm việc nhóm; không phải mệnh đơn độc xông pha.',
  },
  魁钺同会: {
    name: 'Khôi Việt Đồng Hội',
    description:
      'Thiên Khôi Thiên Việt đồng hội Mệnh tam phương — Thiên Ất quý nhân gia trì; lúc khó thường có người đắc lực giúp. Nên chủ động giữ nhân mạch.',
  },
  科权双会: {
    name: 'Khoa Quyền Song Hội',
    description:
      'Hóa Khoa + Hóa Quyền đồng hội tam phương — danh quyền song mỹ (học thức/danh tiếng + lực kiểm soát). Hợp tuyến «chuyên gia uy tín» (y, luật, giáo sư, kỹ thuật nòng cốt).',
  },

  // ── Định Quý / Định Phú / Định Bần (đinh* modules) ──
  日出扶桑: {
    name: 'Nhật Xuất Phù Tang',
    description: 'Thái Dương tại Mão thủ Mệnh (hoặc Quan lộc) — mặt trời mọc Phù Tang, quang huy sơ chiếu.',
  },
  月落亥宫: {
    name: 'Nguyệt Lạc Hợi Cung',
    description: 'Thái Âm tại Hợi thủ Mệnh — còn gọi «Nguyệt Lãng Thiên Môn», ánh trăng viên chiếu.',
  },
  月生沧海: {
    name: 'Nguyệt Sinh Thương Hải',
    description: 'Thái Âm tại Tý cung thủ Điền trạch — trăng sinh biển xanh, điền trạch có khí.',
  },
  辅弼拱主: {
    name: 'Phụ Bật Củng Chủ',
    description: 'Tử Vi thủ Mệnh, Tả Hữu đến củng (hoặc giáp) — đế ngôi có thần phụ tá.',
  },
  财印夹禄: {
    name: 'Tài Ấn Giáp Lộc',
    description: 'Lộc thủ Mệnh, Thiên Lương Thiên Tướng đến giáp — tài ấn kẹp lộc, nhập Tài cũng vậy.',
  },
  禄马佩印: {
    name: 'Lộc Mã Bội Ấn',
    description: 'Trước Mã có Lộc, Ấn tinh đồng cung — Lộc Mã đeo ấn, hành động có quyền có tài.',
  },
  坐贵向贵: {
    name: 'Tọa Quý Hướng Quý',
    description: 'Khôi Việt tại Mệnh chồng ngồi chồng củng — ngồi quý hướng quý, quý nhân dày.',
  },
  马头带剑: {
    name: 'Mã Đầu Đới Kiếm',
    description: 'Mã có Nhận (Kình Dương) — Mã Đầu đới kiếm; khác với cách Mã Đầu Đới Tiễn ở Ngọ.',
  },
  七杀朝斗: {
    name: 'Thất Sát Triều Đẩu',
    description: 'Thất Sát triều đẩu — tước lộc vinh xương; tướng tinh được thế, hợp võ chức / khai phá.',
  },
  日月并明: {
    name: 'Nhật Nguyệt Tịnh Minh',
    description: 'Thái Dương tại Tỵ, Thái Âm tại Dậu, Mệnh ngồi Tỵ hoặc Dậu — nhật nguyệt cùng sáng.',
  },
  日月同临: {
    name: 'Nhật Nguyệt Đồng Lâm',
    description: 'Nhật Nguyệt đồng cung thủ Mệnh — âm dương cùng lâm, lực cân bằng.',
  },
  刑囚夹印: {
    name: 'Hình Tù Giáp Ấn',
    description: 'Thiên Hình Liêm Trinh đồng lâm thân/mệnh — chủ vũ dũng; cần giữ chính đạo.',
  },
  科权禄拱: {
    name: 'Khoa Quyền Lộc Củng',
    description: 'Khoa Quyền Lộc tam hóa hội Mệnh tam phương — danh quyền tài cùng củng.',
  },
  贪火相逢: {
    name: 'Tham Hỏa Tương Phùng',
    description: 'Tham Lang Hỏa Tinh thủ Mệnh đồng cư miếu vượng — gặp nhau ở đất tốt, dễ phát đột ngột.',
  },
  武曲守垣: {
    name: 'Vũ Khúc Thủ Viên',
    description: 'Vũ Khúc thủ Mệnh ở Mão cung — thủ viên chân cách; cung khác không tính.',
  },
  紫府朝垣: {
    name: 'Tử Phủ Triều Viên',
    description: 'Mệnh ngồi Dần/Thân, Tử Vi Thiên Phủ đồng cung triều viên — đế phủ đồng huy.',
  },
  文星暗拱: {
    name: 'Văn Tinh Ám Củng',
    description: 'Văn Xương Văn Khúc giáp Mệnh (ám củng) — văn tinh ngầm phù, lợi khoa giáp.',
  },
  权禄生逢: {
    name: 'Quyền Lộc Sinh Phùng',
    description: 'Hóa Quyền Hóa Lộc thủ Mệnh miếu vượng — quyền lộc sinh gặp; hãm địa không tính.',
  },
  羊刃入庙: {
    name: 'Dương Nhận Nhập Miếu',
    description: 'Kình Dương tại Thìn/Tuất/Sửu/Mùi thủ Mệnh gặp cát — dương nhận nhập miếu hóa hung thành dụng.',
  },
  巨机居卯: {
    name: 'Cự Cơ Cư Mão',
    description: 'Cự Môn Thiên Cơ đồng cung Mão thủ Mệnh — cơ biến + khẩu tài ở đất tốt.',
  },
  明禄暗禄: {
    name: 'Minh Lộc Ám Lộc',
    description: 'Lộc Tồn thủ Mệnh (minh), đối cung Hóa Lộc (ám) — minh ám song lộc.',
  },
  科明暗禄: {
    name: 'Khoa Minh Ám Lộc',
    description: 'Khoa và minh/ám lộc hội chiếu — danh với lộc cùng tới (các nhà chú giải hơi khác nhau).',
  },
  金舆扶驾: {
    name: 'Kim Dư Phù Giá',
    description: 'Tử Vi thủ Mệnh, trước sau có Nhật Nguyệt đến giáp — kim dư phù giá, đế ngôi được rước.',
  },
  财荫夹印: {
    name: 'Tài Ấm Giáp Ấn',
    description: 'Tài tinh và ấm tinh giáp ấn (Thiên Tướng) — tài ấm kẹp ấn, quyền có hậu thuẫn vật chất.',
  },
  日月夹财: {
    name: 'Nhật Nguyệt Giáp Tài',
    description: 'Nhật Nguyệt giáp Tài bạch — nguồn sáng soi tài khố, tài vận được nâng.',
  },
  财禄夹马: {
    name: 'Tài Lộc Giáp Mã',
    description: 'Tài Lộc giáp Thiên Mã — động thì có tài, Mã mang lộc đi.',
  },
  荫印拱身: {
    name: 'Ấm Ấn Củng Thân',
    description: 'Ấm tinh và ấn tinh củng Thân — thân được che chở và ấn tín.',
  },
  日月照璧: {
    name: 'Nhật Nguyệt Chiếu Bích',
    description: 'Nhật Nguyệt chiếu vách (điền trạch/đối cung liên quan) — nhà cửa sáng sủa có khí.',
  },
  金灿光辉: {
    name: 'Kim Xán Quang Huy',
    description: 'Kim khí rực rỡ — tài quan có sắc, cách định phú thường gặp.',
  },
  生不逢时: {
    name: 'Sinh Bất Phùng Thời',
    description: 'Sinh không gặp thời — cát tinh thất thế hoặc hung thần đắc địa; cần hậu thiên bù đắp.',
  },
  禄逢两杀: {
    name: 'Lộc Phùng Lưỡng Sát',
    description: 'Lộc gặp hai sát — tài lộc bị sát tinh uy hiếp; giữ thành và phòng rủi ro.',
  },
  马落空亡: {
    name: 'Mã Lạc Không Vong',
    description: 'Thiên Mã rơi không vong — động mà không tới nơi; kế hoạch xa dễ trống.',
  },
  日月藏辉: {
    name: 'Nhật Nguyệt Tàng Huy',
    description: 'Nhật Nguyệt giấu ánh sáng — quang huy chưa lộ, cần thời vận mới phát.',
  },
  财与囚仇: {
    name: 'Tài Dữ Tù Thù',
    description: 'Tài và tù (Liêm Trinh) tương thù — tài khí và hình tù xung khắc; cẩn trọng tranh chấp tiền bạc.',
  },
  一生孤贫: {
    name: 'Nhất Sinh Cô Bần',
    description: 'Một đời cô bần — tổ hợp cổ thư cảnh báo cô lập và thiếu hụt; hiện đại hiểu là cần chủ động mở nhân mạch và nghề ổn.',
  },
  君子在野: {
    name: 'Quân Tử Tại Dã',
    description: 'Quân tử ở chốn thảo dã — tài đức có mà chưa gặp thời/vị; hợp giữ chí và chờ duyên.',
  },
  两重华盖: {
    name: 'Lưỡng Trùng Hoa Cái',
    description: 'Hai tầng Hoa Cái — tư tưởng thoát tục, duyên tôn giáo nghệ thuật dày; dễ xa thực tế vật chất.',
  },
  风云际会: {
    name: 'Phong Vân Tế Hội',
    description: 'Gió mây gặp hội — thời thế đưa đẩy, cơ hội lớn đến khi các sao hội đủ.',
  },
  锦上添花: {
    name: 'Cẩm Thượng Thiêm Hoa',
    description: 'Gấm thêm hoa — trên nền đã tốt lại thêm cát tinh, vận may chồng lớp.',
  },
  禄衰马困: {
    name: 'Lộc Suy Mã Khốn',
    description: 'Lộc suy Mã khốn — tài động đều yếu; tránh đầu tư lớn khi cách này kích hoạt.',
  },
  衣锦还乡: {
    name: 'Y Cẩm Hoàn Hương',
    description: 'Áo gấm về làng — thành tựu ở xa rồi trở về vinh hiển.',
  },
  步数无依: {
    name: 'Bộ Số Vô Y',
    description: 'Bước số không nơi nương — thiếu điểm tựa; cần tự lập và chọn minh chủ/đối tác vững.',
  },
  水上驾星: {
    name: 'Thủy Thượng Giá Tinh',
    description: 'Sao cưỡi trên nước — hình tượng lưu động; tài và danh đến rồi đi, cần neo giữ.',
  },
  吉凶相伴: {
    name: 'Cát Hung Tương Bạn',
    description: 'Cát hung đi cùng — thuận nghịch đan xen; biết dùng cát tránh hung.',
  },
  枯木逢春: {
    name: 'Khô Mộc Phùng Xuân',
    description: 'Cây khô gặp xuân — sau suy có sinh; trung vận về sau dễ mở.',
  },
  昌曲同会: {
    name: 'Xương Khúc Đồng Hội',
    description:
      'Văn Xương Văn Khúc đồng hội tam phương tứ chính — tài hoa trác việt, khẩu tài văn bút đều tốt. Hợp ngành cần diễn đạt và văn tài; có Hóa Khoa gia trì thì danh tiếng càng rạng.',
  },
  化科入身: {
    name: 'Hóa Khoa nhập Thân',
    description:
      'Hóa Khoa nhập Thân cung — chủ danh tiếng, văn thư, học thuật. Nghê sư gọi Hóa Khoa là «quý nhân tinh»: phẩm chất được coi trọng; hợp văn thư, giáo dục, nghiên cứu, tư vấn, văn sáng — hướng «lấy danh cầu lợi».',
  },
  太阴化忌入迁: {
    name: 'Thái Âm hóa Kỵ nhập Thiên di',
    description:
      'Thái Âm hóa Kỵ tọa Thiên di cung — xuất ngoại, viễn hành và nhân tế dễ sóng gió; nên thủ, không nên động lớn.',
  },
};

/** Điều kiện cách cục → câu Việt hoàn chỉnh (khớp đúng chuỗi engine). */
export const CONDITION_VI: Record<string, string> = {
  '七杀、破军、贪狼三星齐入命宫三方四正':
    'Thất Sát, Phá Quân, Tham Lang tam tinh hội nhập Mệnh cung tam phương tứ chính',
  '辅弼同会（变动中得贵人）': 'Phụ Bật đồng hội (biến động gặp quý nhân)',
  '火星铃星分居命宫前后两宫': 'Hỏa Tinh, Linh Tinh phân cư hai cung trước sau Mệnh',
  '文昌文曲分居命宫前后两宫': 'Văn Xương, Văn Khúc phân cư hai cung trước sau Mệnh',
  '天魁天钺分居命宫前后两宫': 'Thiên Khôi, Thiên Việt phân cư hai cung trước sau Mệnh',
  '左辅右弼分居命宫前后两宫': 'Tả Phụ, Hữu Bật phân cư hai cung trước sau Mệnh',
  '地空地劫分居命宫前后两宫': 'Địa Không, Địa Kiếp phân cư hai cung trước sau Mệnh',
  '擎羊陀罗分居命宫前后两宫': 'Kình Dương, Đà La phân cư hai cung trước sau Mệnh',
  '太阳太阴分居命宫前后两宫': 'Thái Dương, Thái Âm phân cư hai cung trước sau Mệnh',
  '紫微天府同宫（不在命宫，会照减力）':
    'Tử Vi Thiên Phủ đồng cung (không tại Mệnh cung, hội chiếu giảm lực)',
  '左辅右弼同会': 'Tả Phụ Hữu Bật đồng hội',
  '再会昌曲': 'thêm hội Xương Khúc',
  '再会魁钺': 'thêm hội Khôi Việt',
  '再会化科': 'thêm hội Hóa Khoa',
  '武曲贪狼对宫拱照': 'Vũ Khúc Tham Lang đối cung củng chiếu',
  '会照命宫三方': 'hội chiếu Mệnh cung tam phương',
  '贪狼会照铃星': 'Tham Lang hội chiếu Linh Tinh',
  '贪狼会照命宫三方': 'Tham Lang hội chiếu Mệnh cung tam phương',
  '贪狼庙旺': 'Tham Lang miếu vượng',
  '贪狼遇空劫（财来财去）': 'Tham Lang gặp không kiếp (tài đến tài đi)',
  '廉贞天相同宫': 'Liêm Trinh Thiên Tướng đồng cung',
  '左辅会照': 'Tả Phụ hội chiếu',
  '文昌会照': 'Văn Xương hội chiếu',
  '天马入命宫': 'Thiên Mã nhập Mệnh cung',
  '天马入迁移宫': 'Thiên Mã nhập Thiên di cung',
  '禄存入身宫': 'Lộc Tồn nhập Thân cung',
  '禄存入命宫': 'Lộc Tồn nhập Mệnh cung',
  '文昌、文曲同会命宫三方四正':
    'Văn Xương, Văn Khúc đồng hội Mệnh cung tam phương tứ chính',
  '左辅、右弼同会命宫三方四正':
    'Tả Phụ, Hữu Bật đồng hội Mệnh cung tam phương tứ chính',
  '天魁、天钺同会命宫三方四正':
    'Thiên Khôi, Thiên Việt đồng hội Mệnh cung tam phương tứ chính',
  '天机、太阴、天同、天梁四星齐入命宫三方四正':
    'Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương tứ tinh hội nhập Mệnh cung tam phương tứ chính',
  '三方四正会天机、天同、天梁（机月同梁缺太阴）':
    'Tam phương tứ chính hội Thiên Cơ, Thiên Đồng, Thiên Lương (Cơ Nguyệt Đồng Lương thiếu Thái Âm)',
  '武曲七杀同宫': 'Vũ Khúc Thất Sát đồng cung',
  '武曲化禄': 'Vũ Khúc Hóa Lộc',
  '武杀宫煞星过多': 'Cung Vũ-Sát sát tinh quá nhiều',
  '天同天梁同宫': 'Thiên Đồng Thiên Lương đồng cung',
  '太阳太阴同入丑宫': 'Thái Dương Thái Âm đồng nhập Sửu cung',
  '日月宫煞星同坐': 'Cung Nhật Nguyệt sát tinh đồng tọa',
  '紫微独坐命宫（无天府同坐）': 'Tử Vi độc tọa Mệnh cung (không Thiên Phủ đồng tọa)',
  '无辅弼（孤君无臣）': 'Không Phụ Bật (cô quân vô thần)',
  '天府坐命三方': 'Thiên Phủ tọa Mệnh tam phương',
  '天相坐命三方': 'Thiên Tướng tọa Mệnh tam phương',
  '两星不同宫': 'Hai sao không đồng cung',
  '太阴化忌坐迁宫': 'Thái Âm Hóa Kỵ tọa Thiên di cung',
  '太阴化权入官禄宫': 'Thái Âm Hóa Quyền nhập Quan lộc cung',
  '贪狼化权入官禄宫': 'Tham Lang Hóa Quyền nhập Quan lộc cung',
  '武曲化禄入财帛宫': 'Vũ Khúc Hóa Lộc nhập Tài bạch cung',
  '紫微化科入身宫': 'Tử Vi Hóa Khoa nhập Thân cung',
  '巨门太阳同入申宫': 'Cự Môn Thái Dương đồng nhập Thân cung',
  '申宫太阳偏西，巨门暗曜更显': 'Thân cung Thái Dương lệch tây, Cự Môn ám diệu càng lộ',
  '化禄会照三方四正': 'Hóa Lộc hội chiếu tam phương tứ chính',
  '禄存会照三方四正': 'Lộc Tồn hội chiếu tam phương tứ chính',
  '化禄、化权、化科三吉化齐会命宫三方四正':
    'Hóa Lộc, Hóa Quyền, Hóa Khoa tam cát hóa đồng hội Mệnh cung tam phương tứ chính',
  '廉贞、七杀、擎羊三星会照三方四正':
    'Liêm Trinh, Thất Sát, Kình Dương tam tinh hội chiếu tam phương tứ chính',
  '巨门、火星、擎羊三星会照三方四正':
    'Cự Môn, Hỏa Tinh, Kình Dương tam tinh hội chiếu tam phương tứ chính',
  '铃星、文昌、陀罗、武曲四星会照三方四正':
    'Linh Tinh, Văn Xương, Đà La, Vũ Khúc tứ tinh hội chiếu tam phương tứ chính',
  '武曲贪狼同宫（丑/未）': 'Vũ Khúc Tham Lang đồng cung (Sửu/Mùi)',
  '武贪宫遇空劫': 'Cung Vũ-Tham gặp không kiếp',
  '再遇火星/铃星（火贪/铃贪叠加）': 'Thêm gặp Hỏa/Linh (Hỏa Tham / Linh Tham chồng)',
  '三方有化禄或化权（动得有力）': 'Tam phương có Hóa Lộc hoặc Hóa Quyền (động được lực)',
  '廉相宫坐擎羊（廉杀羊倾向）': 'Cung Liêm-Tướng tọa Kình Dương (khuynh hướng Liêm Sát Dương)',
  '紫府宫坐空劫（破紫府之贵气）': 'Cung Tử-Phủ tọa không kiếp (phá quý khí Tử Phủ)',
  '文昌文曲同会': 'Văn Xương Văn Khúc đồng hội',
  '化忌坐命': 'Hóa Kỵ tọa Mệnh',
  '《全书》定贵局第11条：见前批注。〈骨髓赋〉：「七杀朝斗，爵禄荣昌」':
    '«Toàn Thư» Định quý cục điều 11: xem chú trước. 〈Tủy Cốt Phú〉: «Thất Sát triều đẩu, tước lộc vinh xương»',
  '《全书》定贵局第9条：谓魁钺在命迭相坐拱是也':
    '«Toàn Thư» Định quý cục điều 9: Khôi Việt tại Mệnh chồng ngồi chồng củng',
  '《全书》定贵局第14条：见前批注。日月同宫守命':
    '«Toàn Thư» Định quý cục điều 14: xem chú trước. Nhật Nguyệt đồng cung thủ Mệnh',
  '《全书》定贫贱局第4条：日月反背又逢巨暗是也':
    '«Toàn Thư» Định bần tiện cục điều 4: Nhật Nguyệt phản bối lại gặp Cự ám',
  '《全书》定富局第2条：武守命，日月来夹是也，财帛宫亦然':
    '«Toàn Thư» Định phú cục điều 2: Vũ thủ Mệnh, Nhật Nguyệt đến giáp; Tài bạch cung cũng vậy',
};

/** Nguồn cổ tịch → tiếng Việt Hán Việt. */
export const SOURCE_VI: Record<string, string> = {
  '《紫微斗数全书·杀破狼》': '«Tử Vi Đẩu Số Toàn Thư · Sát Phá Lang»',
  '《紫微斗数全书·紫府同宫格》': '«Tử Vi Đẩu Số Toàn Thư · Tử Phủ Đồng Cung cách»',
  '《紫微斗数全书·府相朝垣格》': '«Tử Vi Đẩu Số Toàn Thư · Phủ Tướng Triều Viên cách»',
  '《紫微斗数全书·机月同梁格》': '«Tử Vi Đẩu Số Toàn Thư · Cơ Nguyệt Đồng Lương cách»',
  '《紫微斗数全书·双禄朝垣》': '«Tử Vi Đẩu Số Toàn Thư · Song Lộc Triều Viên»',
  '《紫微斗数全书·四化论》': '«Tử Vi Đẩu Số Toàn Thư · Tứ hóa luận»',
  '《紫微斗数全书·天马星》': '«Tử Vi Đẩu Số Toàn Thư · Thiên Mã tinh»',
  '《紫微斗数全书·巨日同宫》': '«Tử Vi Đẩu Số Toàn Thư · Cự Nhật Đồng Cung»',
  '《紫微斗数全书·廉杀羊》': '«Tử Vi Đẩu Số Toàn Thư · Liêm Sát Dương»',
  '《紫微斗数全书·文星论》': '«Tử Vi Đẩu Số Toàn Thư · Văn tinh luận»',
  '《紫微斗数全书·禄存星》': '«Tử Vi Đẩu Số Toàn Thư · Lộc Tồn tinh»',
  '《紫微斗数全书·辅弼夹命》': '«Tử Vi Đẩu Số Toàn Thư · Phụ Bật Giáp Mệnh»',
  '《紫微斗数全书·辅弼论》': '«Tử Vi Đẩu Số Toàn Thư · Phụ Bật luận»',
  '《紫微斗数全书·魁钺论》': '«Tử Vi Đẩu Số Toàn Thư · Khôi Việt luận»',
  '《紫微斗数全书·日月夹命》': '«Tử Vi Đẩu Số Toàn Thư · Nhật Nguyệt Giáp Mệnh»',
  '《紫微斗数全书·三奇加会》': '«Tử Vi Đẩu Số Toàn Thư · Tam Kỳ Gia Hội»',
  '《紫微斗数全书·君臣庆会格》': '«Tử Vi Đẩu Số Toàn Thư · Quân Thần Khánh Hội cách»',
  '《紫微斗数全书·阳梁昌禄格》': '«Tử Vi Đẩu Số Toàn Thư · Dương Lương Xương Lộc cách»',
  '《紫微斗数全书》': '«Tử Vi Đẩu Số Toàn Thư»',
  '《紫微斗数骨髓赋》': '«Tử Vi Đẩu Số Tủy Cốt Phú»',
  '《紫微斗数骨髓赋·石中隐玉》': '«Tử Vi Đẩu Số Tủy Cốt Phú · Thạch Trung Ẩn Ngọc»',
  '《紫微斗数骨髓赋·羊陀夹忌》': '«Tử Vi Đẩu Số Tủy Cốt Phú · Dương Đà Giáp Kỵ»',
  '《紫微斗数骨髓赋·巨火羊》': '«Tử Vi Đẩu Số Tủy Cốt Phú · Cự Hỏa Dương»',
  '《紫微斗数骨髓赋·铃昌陀武》': '«Tử Vi Đẩu Số Tủy Cốt Phú · Linh Xương Đà Vũ»',
  '《紫微斗数骨髓赋·马头带箭》': '«Tử Vi Đẩu Số Tủy Cốt Phú · Mã Đầu Đới Tiễn»',
  '《紫微斗数全集·明珠出海》': '«Tử Vi Đẩu Số Toàn Tập · Minh Châu Xuất Hải»',
  '《紫微斗数全书·卷一·定贵局》第11条': '«Tử Vi Đẩu Số Toàn Thư · quyển I · Định quý cục» điều 11',
  '《紫微斗数全书·卷一·定贵局》第14条': '«Tử Vi Đẩu Số Toàn Thư · quyển I · Định quý cục» điều 14',
  '《紫微斗数全书·卷一·定贵局》第9条': '«Tử Vi Đẩu Số Toàn Thư · quyển I · Định quý cục» điều 9',
  '《紫微斗数全书·卷一·定贫贱局》第4条': '«Tử Vi Đẩu Số Toàn Thư · quyển I · Định bần tiện cục» điều 4',
  '《紫微斗数全书·卷一·定富局》第2条': '«Tử Vi Đẩu Số Toàn Thư · quyển I · Định phú cục» điều 2',
};

function safePatternText(text: string): string {
  const exact = CONDITION_VI[text] ?? SOURCE_VI[text];
  if (exact) return exact;
  let out = localizeZiweiText(text);
  out = out.replace(/、/g, ', ').replace(/[ \t]{2,}/g, ' ').trim();
  return out;
}

export function patternLabel(name: string, withHan = true): string {
  const hit = PATTERN_VI[name];
  if (hit) return withHan ? `${hit.name} (${name})` : hit.name;

  let m = name.match(/^(.+)化禄入命$/);
  if (m) {
    const label = `${starShort(m[1])} hóa Lộc nhập Mệnh`;
    return withHan ? `${label} (${name})` : label;
  }
  m = name.match(/^(.+)化忌入(命|迁)$/);
  if (m) {
    const where = m[2] === '命' ? 'Mệnh' : 'Thiên di';
    const label = `${starShort(m[1])} hóa Kỵ nhập ${where}`;
    return withHan ? `${label} (${name})` : label;
  }
  m = name.match(/^(.+)化科入身$/);
  if (m) {
    const label = `${starShort(m[1])} hóa Khoa nhập Thân`;
    return withHan ? `${label} (${name})` : label;
  }
  m = name.match(/^(.+)化权入官$/);
  if (m) {
    const label = `${starShort(m[1])} hóa Quyền nhập Quan`;
    return withHan ? `${label} (${name})` : label;
  }

  const approx = localizeZiweiText(name);
  if (approx !== name) return withHan ? `${approx} (${name})` : approx;
  return name;
}

export function patternDescription(name: string, fallback: string): string {
  const hit = PATTERN_VI[name];
  if (hit?.description) return hit.description;
  return safePatternText(fallback);
}

export function patternConditionLine(parts: string[]): string {
  return parts.map(safePatternText).join(' · ');
}

export function patternSource(source: string): string {
  return SOURCE_VI[source] ?? safePatternText(source);
}
