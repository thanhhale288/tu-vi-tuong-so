/** Luận giải sao (lớp hiển thị) — tách khỏi StarDetailPanel để dễ bảo trì. */

export type StarDetailVi = {
  niHaixia: string;
  classical: string;
  bestPalace: string;
  worstPalace: string;
  career: string;
  relationship: string;
  wealth: string;
  health: string;
};

export const STAR_DETAILS_VI: Record<string, StarDetailVi> = {
  紫微: {
    niHaixia:
      'Nghê sư coi Tử Vi là đế tinh: tại Mệnh có khí cô ngạo, thích một mình, không thích bị quản. Cần Tả Phụ Hữu Bật giáp mới phát khí đế vương; không thì «cô quân» — giàu mà không quý. Tử Vi ở Thìn/Tuất tốt nhất, cùng Thiên Phủ thành song tinh, tài quan song mỹ. Sợ Hỏa, Linh, Kình Dương, Đà La đồng cung — thêm sát thì cô quý, có quyền thiếu tài.',
    classical:
      'Cổ quyết: «Tử Vi đế tọa lâm mệnh chủ tôn quý, thống lĩnh chúng tinh.» Nam Bắc Sơn Nhân: «Tử Vi thủ mệnh tại Thìn, tài quan song mỹ, xuất tướng nhập tướng; Tý cung an mệnh thì phú quý không bền.»',
    bestPalace: 'Mệnh cung (Thìn/Tuất), Quan lộc cung',
    worstPalace: 'Tật ách cung, Phu thê cung',
    career: 'Chính giới, quản lý, khởi nghiệp độc lập — khí đế vương, hợp đứng một mình',
    relationship: 'Tình cảm thụ động, tự tôn cao, cần đối phương chủ động; có khuynh hướng cô đơn, muộn hôn thì cát',
    wealth: 'Tài ổn, thủ thành hơn tiến thủ; Thìn/Tuất tài quan song mỹ, hợp đầu tư tích lũy',
    health: 'Thổ — chú tỳ vị tiêu hóa; tránh quá lao, giữ giờ giấc',
  },
  天机: {
    niHaixia:
      'Thiên Cơ là tham mưu tinh — rất thông minh nhưng lộ thông minh dễ tổn thân. Hóa Kỵ phiền nhất: thông minh phản bị thông minh hại. Thuộc Mộc, hay biến; tại Mệnh tư duy nhanh nhưng đa mưu thiểu quyết, cần xa quê mới phát; ứng biến là sở trường.',
    classical:
      'Cổ quyết: «Vi nhân sinh tinh hoạt, tự hảo tác kinh doanh; Thiên Cơ thuộc Mộc… ly tông tất viễn thân.» Chú: miếu vượng thì tinh minh khéo hoạch định; hãm địa thì ám đạm.',
    bestPalace: 'Mệnh cung (Mão), Quan lộc cung',
    worstPalace: 'Phu thê cung',
    career: 'Chuyên gia kỹ thuật, mưu sĩ, nghiên cứu, IT, hoạch định — dùng óc hơn tay; hợp ly hương',
    relationship: 'Tình cảm hay biến, nhiều ý nghĩ khó chuyên nhất; muộn hôn, học buông lo',
    wealth: 'Kiếm tiền bằng trí tuệ kỹ năng, kém giữ tiền; nghề chuyên môn thì tài ổn',
    health: 'Mộc — gan mật, thần kinh; lo nhiều dễ mất ngủ, nên tĩnh tâm',
  },
  太阳: {
    niHaixia:
      'Thái Dương khí «đại trượng phu»: Mão đến Ngọ nhập miếu, quang minh; sau Ngọ dần hãm. Tại Mệnh hào phóng, sĩ diện; nam mệnh lợi, nữ mệnh dễ quá mạnh. Đại diện cha/trưởng bối; hợp công chức, sự nghiệp công chúng. Lạc hãm: trước cần cù sau lười, cô quả lao lục.',
    classical:
      'Cổ quyết: «Thái Dương cư Ngọ vi nhập miếu… nam mệnh tối giai; lạc hãm tắc cô quả lao lục.» Chú: Ngọ cung thủ mệnh tài quan song mỹ.',
    bestPalace: 'Mệnh cung (Mão–Ngọ), Quan lộc cung',
    worstPalace: 'Phu thê cung (nữ mệnh), Tật ách cung',
    career: 'Công chức, chính giới, quản lý, quan hệ công chúng, giáo dục, truyền thông',
    relationship: 'Nam duyên tốt nhưng dễ phong lưu; nữ độc lập mạnh — cần bạn đời ôn hòa',
    wealth: 'Tài nhờ nỗ lực, hay bố thí, kém tích lũy; miếu thì vượng, hãm thì sóng',
    health: 'Hỏa — tim, mắt; hãm địa dễ quá lao, cần nghỉ đủ',
  },
  武曲: {
    niHaixia:
      'Vũ Khúc chủ tài bạch, cương cứng — sợ cô khắc. Tại Mệnh ý chí vững, hợp tài chính; tình cảm quá thẳng dễ tổn thương người. Hóa Kỵ cẩn huyết quang. Thìn/Tuất/Sửu/Mùi đắc vượng; cùng Thất Sát thành Tướng Tài cách — tài cục rất tốt.',
    classical:
      'Cổ quyết: «Vũ Khúc thuộc Kim, cương cường… thủ mệnh ư vượng địa, xuất tướng nhập tướng.» Chú: cùng Thất Sát đồng cung là Tướng Tài cách, chủ đại phú.',
    bestPalace: 'Mệnh cung (Thìn/Tuất/Sửu/Mùi), Tài bạch, Quan lộc',
    worstPalace: 'Phu thê cung',
    career: 'Tài chính, quân cảnh, kế toán, kỹ thuật — chấp hành mạnh, cần quyết đoán',
    relationship: 'Thẳng tính thiếu lãng mạn; cần bạn đời dịu dàng; tránh cô khắc tình cảm',
    wealth: 'Tài tinh bản mệnh — lý tài xuất sắc; Thìn/Tuất tài quan song mỹ',
    health: 'Kim — phổi, hô hấp, răng; Hóa Kỵ phòng huyết quang bất ngờ',
  },
  天同: {
    niHaixia:
      'Thiên Đồng là phúc tinh, «lười» nhất. Tại Mệnh thích hưởng phúc, ít cạnh tranh, hợp việc ổn định. Cùng Thiên Lương đồng cung tốt — vừa hưởng vừa có che chở. Hóa Lộc rất đẹp: áo cơm không lo. Hãm địa thì phúc giảm.',
    classical:
      'Cổ quyết: «Thiên Đồng vi phúc đức chi tinh… chủ nhất sinh tiêu dao.» Chú: tam phương vô sát — đời vui, áo cơm đủ; thêm cát thì phú quý song toàn.',
    bestPalace: 'Mệnh cung, Phúc đức cung',
    worstPalace: 'Quan lộc cung',
    career: 'Dịch vụ, giải trí, ẩm thực, văn nghệ — môi trường nhẹ; kỵ áp lực cao',
    relationship: 'Ôn hòa thụ động, hôn nhân khá ổn, dễ gần',
    wealth: 'Tài không nổi bật, sống bằng lương ổn; khó đại phú',
    health: 'Thủy — thận, bàng quang; thể chất yếu hơn, vận động vừa phải',
  },
  廉贞: {
    niHaixia:
      'Liêm Trinh là thứ đào hoa — tài hoa nhưng tình cảm phức tạp. Hóa Kỵ rất hung: quan tư, lao ngục, bất ngờ. Cùng Thiên Tướng đồng cung hóa hung thành cát — hành chính ấn thụ. Thuộc Hỏa, tính cương liệt, đời nhiều sóng; giữ chính thì thành khí.',
    classical:
      'Cổ quyết: «Liêm Trinh vi thứ đào hoa… Liêm Tướng đồng cung, hóa hung vi cát.» Chú: gặp cát thì tài hoa; Hóa Kỵ thì quan phi huyết quang.',
    bestPalace: 'Quan lộc (phối Thiên Tướng), Mệnh (khi Hóa Lộc)',
    worstPalace: 'Mệnh (khi Hóa Kỵ), Phu thê',
    career: 'Nghệ thuật, giải trí, luật, công chức (có Thiên Tướng) — giữ chính nghiệp mới bền',
    relationship: 'Đào hoa nhiều, tình cảm phức tạp; muộn hôn, chọn bạn đời vững',
    wealth: 'Tài sóng, kiếm bằng tài nghệ; Hóa Kỵ phòng tranh chấp pháp lý tài chính',
    health: 'Hỏa — tim, máu, gan; Hóa Kỵ phòng ngoại thương / phẫu thuật',
  },
  天府: {
    niHaixia:
      'Thiên Phủ là tài khố, thủ thành — không chủ động phát tài nhưng giữ được của. Tại Mệnh ổn trọng; nữ mệnh tốt, vượng phu hưng gia. Thích Tử Vi đồng cung/đối chiếu thành song tinh. Sợ Không Kiếp giáp — tài khố thủng.',
    classical:
      'Cổ quyết: «Thiên Phủ vi tài khố… nữ mệnh phùng chi, năng vượng phu ích tử.» Chú: tam phương cát tụ thì phú quý; gặp Không Kiếp thì khó tích tài.',
    bestPalace: 'Mệnh, Tài bạch, Điền trạch',
    worstPalace: 'Thiên di cung',
    career: 'Hành chính quản lý, tài chính, bảo hiểm, địa ốc — thủ thành hơn mạo hiểm',
    relationship: 'Ổn định, vì nhà; coi trọng an toàn kinh tế gia đình',
    wealth: 'Tài rất tốt, giữ tiền mạnh; hợp tích lũy và bất động sản',
    health: 'Thổ — tỳ vị; thể chất ổn, giữ ăn uống đều',
  },
  太阴: {
    niHaixia:
      'Thái Âm là tài tinh, lợi nữ mệnh; cũng đại diện mẹ/vợ với nam. Nhập miếu tài cực tốt; hãm địa tài bị trở. Hóa Kỵ chú người thân nữ. Hợi/Tý nhập miếu — thanh nhã tinh tế, coi trọng nội tâm.',
    classical:
      'Cổ quyết: «Thái Âm vi tài tinh, lợi nữ mệnh; Hợi Tý nhập miếu… Ngọ vị lạc hãm.»',
    bestPalace: 'Mệnh cung (Hợi/Tý), Tài bạch',
    worstPalace: 'Mệnh cung (Ngọ hãm)',
    career: 'Tài chính, địa ốc, nghệ thuật, giáo dục — cần thẩm mỹ và kiên nhẫn',
    relationship: 'Dịu dàng tinh tế, cần quan hệ ổn có cảm giác an toàn',
    wealth: 'Miếu thì tài cực vượng; hãm cần nỗ lực; khéo tích, kém mạo hiểm',
    health: 'Thủy — thận, tử cung (nữ); cảm xúc ảnh hưởng sức khỏe',
  },
  贪狼: {
    niHaixia:
      'Tham Lang đa tài đa nghệ, đào hoa nặng. Hóa Lộc nhập Mệnh thì duyên người cực mạnh. Sao muộn phát — trung niên mới thật phát. Dần/Thân nhập miếu tốt; gặp Không Kiếp thì đời sóng, khó tụ tài.',
    classical:
      'Cổ quyết: «Tham Lang phát phúc hanh thông… nhiên nan quá tam thập tuổi, vãn phát giả chúng.»',
    bestPalace: 'Mệnh (Hóa Lộc), Phúc đức, Thiên di',
    worstPalace: 'Tật ách cung',
    career: 'Nghệ thuật, giải trí, quan hệ công chúng, bán hàng, ngũ thuật — dựa nhân mạch và tài nghệ',
    relationship: 'Đào hoa cực vượng; muộn hôn, sau hôn cần tiết chế',
    wealth: 'Kiếm bằng nhân mạch tài nghệ; trung lão niên mới ổn; Hóa Lộc thì nguồn rộng',
    health: 'Mộc (kèm thủy) — gan thận; đào hoa quá dễ hao tinh lực',
  },
  巨门: {
    niHaixia:
      'Cự Môn là khẩu thiệt thị phi — hóa Lộc/Quyền thì chuyển cát, lấy khẩu tài kiếm sống. Tại Mệnh đa nghi, giỏi biện; hợp luật sư, giáo viên, bán hàng. Sợ Hóa Kỵ — khẩu thiệt kiện tụng. Tý/Ngọ khá tốt.',
    classical:
      'Cổ quyết: «Cự Môn vi ám diệu… hóa Lộc Quyền tắc chuyển vi dĩ khẩu tài mưu sinh.»',
    bestPalace: 'Quan lộc (Hóa Lộc/Quyền), Mệnh (Tý/Ngọ)',
    worstPalace: 'Phu thê, Tật ách (Hóa Kỵ)',
    career: 'Luật sư, giáo viên, bán hàng, MC, đàm phán — khẩu tài là lõi',
    relationship: 'Đa nghi đa慮; giao tiếp là then chốt hôn nhân',
    wealth: 'Kiếm bằng miệng và chuyên môn; Hóa Lộc khá; Hóa Kỵ phòng tranh chấp',
    health: 'Thủy — thận, tai, miệng; lo nhiều dễ tổn, học thư giãn',
  },
  天相: {
    niHaixia:
      'Thiên Tướng là ấn thụ — hành chính thứ vụ. Tại Mệnh quy củ, hợp công chức. Cần sao mạnh phối; độc tọa dễ bình. Thích Liêm Trinh (Liêm Tướng cách); sợ Phá Quân đồng cung (Hình Kỵ giáp Ấn).',
    classical:
      'Cổ quyết: «Thiên Tướng vi ấn thụ… Liêm Tướng đồng cung, chưởng hành chính đại quyền.»',
    bestPalace: 'Quan lộc, Mệnh (phối Liêm Trinh)',
    worstPalace: 'Tài bạch, Mệnh (phối Phá Quân → Hình Kỵ giáp Ấn)',
    career: 'Công chức, hành chính, thư ký, trợ lý — vai phụ trợ cần sao mạnh dẫn',
    relationship: 'Ổn định trung hậu; cần đối phương chủ đạo hướng đi',
    wealth: 'Tài êm, tích từ lương; không hợp đầu tư mạo hiểm',
    health: 'Thủy — thận, bạch huyết; giữ nếp sống đều',
  },
  天梁: {
    niHaixia:
      'Thiên Lương là ấm tinh — che chở người, cũng duyên y dược tôn giáo. Tại Mệnh có duyên trưởng bối; sớm nhiều mài, muộn hưởng phúc. Sợ Hóa Kỵ (trưởng bối/sức khỏe). Cùng Thái Dương đồng cung tốt — nhật nguyệt tịnh minh.',
    classical:
      'Cổ quyết: «Thiên Lương vi ấm tinh… sớm chịu mài luyện, muộn hưởng thanh phúc.»',
    bestPalace: 'Mệnh, Phụ mẫu, Phúc đức',
    worstPalace: 'Tật ách (Hóa Kỵ), Phu thê',
    career: 'Y tế, luật, giáo dục, tôn giáo, tư vấn — che chở và chuyên môn',
    relationship: 'Có trách nhiệm, muộn hôn ổn hơn; trọng đạo nghĩa',
    wealth: 'Tài không phải thế mạnh; ổn nhờ nghề chuyên và quý nhân',
    health: 'Thổ — tiêu hóa, cột sống; Hóa Kỵ chú sức khỏe trưởng bối và bản thân',
  },
  七杀: {
    niHaixia:
      'Thất Sát là tướng tinh — cô độc quả quyết, thích xông pha. Tại Mệnh không chịu tầm thường, hợp quân cảnh khởi nghiệp. Cần có chế hóa (Tử Vi, Phụ Bật…); không thì xung động tổn. Ngọ cung triều đẩu là cách quý.',
    classical:
      'Cổ quyết: «Thất Sát triều đẩu, tước lộc vinh xương.» Tướng tinh đắc địa chủ uy quyền võ chức.',
    bestPalace: 'Mệnh (có chế hóa), Quan lộc',
    worstPalace: 'Phu thê, Tật ách khi sát nặng',
    career: 'Quân cảnh, khởi nghiệp, sales, kỹ thuật cao áp lực — cần kênh xả năng lượng',
    relationship: 'Mạnh mẽ độc lập, dễ khắc; cần bạn đời hiểu và không đè',
    wealth: 'Tài nhờ xông pha và quyết đoán; sóng lớn, cần kỷ luật giữ thành',
    health: 'Kim/Hỏa tùy cục — chú huyết áp, tai nạn do hấp tấp',
  },
  破军: {
    niHaixia:
      'Phá Quân phá cũ dựng mới — lục thân duyên mỏng, đời nhiều biến. Tại Mệnh thích đổi, hợp kỹ thuật sáng tạo. Sợ sát kỵ hội tụ thành phá hoại thuần túy; có Lộc Quyền thì phá thành cơ. Muộn ổn hơn sớm.',
    classical:
      'Cổ quyết: «Phá Quân hóa khí vi hao… chủ khai phá biến động.» Đắc dụng thì đổi mới; thất dụng thì tiêu tán.',
    bestPalace: 'Quan lộc, Thiên di (đắc dụng)',
    worstPalace: 'Mệnh khi sát kỵ dày, Tài bạch',
    career: 'Công nghệ, đổi mới, tư vấn chuyển đổi, quân sự kỹ thuật — phá cách có mục tiêu',
    relationship: 'Duyên mỏng biến động; muộn hôn, chọn người chịu được thay đổi',
    wealth: 'Tài đến tài đi; cần hệ thống giữ tiền sau mỗi đợt phá mở',
    health: 'Thủy/động — chú tai nạn, phẫu thuật, hao tổn do thay đổi liên tục',
  },
};

export const LUCKY_STAR_TEXT_VI: Record<string, string> = {
  文昌: 'Văn Xương nhập cung — học hành thi cử thuận, văn thư ấn ký lợi; hợp việc liên quan chữ nghĩa. Cổ quyết: «Văn Xương khoa giáp, chủ văn chương hiển đạt.»',
  文曲: 'Văn Khúc nhập cung — tài nghệ, khẩu tài, biểu đạt và nghệ thuật mạnh. Cổ quyết: «Văn Khúc vi tài nghệ chi tinh.»',
  左辅: 'Tả Phụ nhập cung — quý nhân nâng đỡ, việc cung đó được hỗ trợ thiện ý. Cổ quyết: «Tả Phụ vi trợ lực chi tinh.»',
  右弼: 'Hữu Bật nhập cung — quý nhân (nhiều duyên nữ) hỗ trợ, hóa hiểm. Cổ quyết: «Hữu Bật vi âm trợ chi tinh.»',
  天魁: 'Thiên Khôi nhập cung — quý nhân ban ngày / nam quý nhiều, hóa hung thành cát. Cổ quyết: «Thiên Khôi vi Thiên Ất quý nhân.»',
  天钺: 'Thiên Việt nhập cung — quý nhân ban đêm / nữ quý nhiều. Cổ quyết: «Thiên Việt vi Ngọc Đường quý nhân.»',
  禄存: 'Lộc Tồn nhập cung — tài lộc thủ thành, có khí tài kiểu bảo thủ. Cổ quyết: «Lộc Tồn vi tài lộc chi tinh.»',
  天马: 'Thiên Mã nhập cung — chạy nhảy biến động, động trung cầu tài; không hợp ngồi chờ. Cổ quyết: «Thiên Mã chủ động, phùng Lộc tắc tài lộc song toàn.»',
};

export const SHA_STAR_TEXT_VI: Record<string, string> = {
  地空: 'Địa Không nhập cung — việc cung dễ cảm giác trống, hao thần; chú sức khỏe tinh thần. Cổ quyết: «Địa Không chủ hư hao.»',
  地劫: 'Địa Kiếp nhập cung — dễ tổn thất bất ngờ, phòng tiểu nhân. Cổ quyết: «Địa Kiếp chủ kiếp tài.»',
  火星: 'Hỏa Tinh nhập cung — hấp tấp xung động; gặp Tham Lang phản thành Hỏa Tham cách (bạo phát).',
  铃星: 'Linh Tinh nhập cung — trở ngại ngầm, phòng sau lưng; nên điềm tĩnh.',
  擎羊: 'Kình Dương nhập cung — hình khắc, nhiều sóng, phòng huyết quang/bất ngờ.',
  陀罗: 'Đà La nhập cung — thị phi dây dưa, trì hoãn; việc nên chuẩn bị sớm.',
};
