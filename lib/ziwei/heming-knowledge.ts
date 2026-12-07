/**
 * Kho tri thức hợp bàn Tử Vi Đẩu Số
 * Dựa trên hệ thống «Thiên Kỷ» của Nghê Hải Hạ + các đoạn đoán cổ điển trong «Tử Vi Đẩu Số Toàn Thư» + tổng hợp tài liệu chuyên môn trên mạng
 * Dùng cho AI phân tích hợp bàn
 *
 * Lưu ý: nhiều đoán ngữ cổ thư (và lời Nghê sư) có giọng tuyệt đối hoặc mang quy ước theo giới/tuổi tác.
 * Khi diễn giải cho người dùng, chỉ coi là xu hướng, thử thách cần lưu ý kèm gợi ý vun đắp, không phải phán quyết;
 * vai trò trong quan hệ áp theo tính chất của cung và sao, không theo giới tính.
 */

// ─── Đoán ngữ đầy đủ của mười bốn chính tinh tại cung Phu Thê ──────────────────────

export const STAR_IN_FUQI_GU: Record<string, {
  summary: string;       // cốt lõi trong một câu
  good: string;          // điều kiện/biểu hiện cát tượng
  bad: string;           // hung tượng/điều cần lưu ý
  spouse_traits: string; // ngoại hình, tính cách của người phối ngẫu
  timing: string;        // gợi ý về thời điểm kết hôn
  ni_quote?: string;     // nguyên văn lời Nghê Hải Hạ
}> = {
  '紫微': {
    summary: 'Người phối ngẫu kiêu hãnh, giỏi giang; nên kết hôn muộn, tình cảm lấy sự tôn trọng làm nền tảng',
    good: 'Tam phương có Phụ Bật giáp cung thì người phối ngẫu hiền năng có tài, sau hôn nhân được quý nhân giúp đỡ; tam hợp gặp Lộc thì tiền tài và lộc đều vẹn toàn',
    bad: 'Cô quân không có phụ tá thì người phối ngẫu cường thế, khó trao đổi; cung Thìn Tuất thì tình nghĩa vợ chồng nhạt mỏng; hội Phá Quân thì trước hôn nhân có nhiều trở ngại',
    spouse_traits: 'Người phối ngẫu khí chất kiêu hãnh, có chính kiến, lòng tự tôn mạnh, năng lực giỏi nhưng không dễ bày tỏ tình cảm',
    timing: 'Thiên về kết hôn muộn hơn, khi đã chín chắn; kết hôn quá sớm dễ gặp nhiều trắc trở (các mốc tuổi theo giới trong sách cũ là quan niệm lỗi thời, không áp dụng)',
    ni_quote: 'Theo quan điểm Nghê sư: "Tử Vi tại cung Phu Thê thì cô khắc, nên kết hôn muộn; tình cảm tốt nhưng chi phí giao tiếp cao" (diễn giải mềm: cần dành thời gian và sự tôn trọng cho nhau)',
  },
  '天机': {
    summary: 'Hôn nhân nhiều biến động; hợp với người phối ngẫu chênh lệch tuổi khá lớn',
    good: 'Gặp Lộc Tồn hoặc Hóa Lộc thì tình cảm còn duy trì được; hội Thái Âm thì thêm phần tinh tế, dịu dàng',
    bad: 'Hóa Kỵ hoặc hội sát tinh thì tình cảm biến đổi lớn, dễ chia ly; Thiên Cơ hay thay đổi, người phối ngẫu do dự trong tình cảm',
    spouse_traits: 'Người phối ngẫu thông minh, hay thay đổi, tâm tư tinh tế, có duyên sâu với tôn giáo triết học, hơi nhạy cảm, dễ lo nghĩ',
    timing: 'Nên chênh lệch tuổi khá lớn (hơn kém từ 6 tuổi trở lên) để giảm xung đột do biến động của hai bên',
    ni_quote: 'Thiên Cơ hay thay đổi, không nên độc tọa, hôn nhân đầy biến động',
  },
  '太阳': {
    summary: 'Thiên về nâng đỡ người phối ngẫu (quy ước cổ thư: nam mệnh giúp vợ, nữ mệnh vượng phu; nên áp theo vai trò trong quan hệ, không theo giới); lạc hãm hóa Kỵ thì dễ có trắc trở cần lưu ý',
    good: 'Miếu vượng (cung Mão đến Thân): người phối ngẫu giỏi giang, hai bên nâng đỡ nhau (cổ thư viết: nam mệnh có nội trợ hiền, nữ mệnh gặp chồng vượng phu), hôn nhân nhiều thuận lợi',
    bad: 'Lạc hãm (cung Dậu đến Dần): người phối ngẫu dễ gặp chuyện sức khỏe hoặc công việc kém thuận lợi, cần quan tâm chăm sóc; Hóa Kỵ: theo cổ thư, dễ có cảm giác lẻ loi trong quan hệ ("trên không thấy cha, dưới không thấy con, giữa không thấy chồng"), giai đoạn đó nên chú ý sức khỏe, an toàn của người phối ngẫu và giữ sự chia sẻ',
    spouse_traits: 'Người phối ngẫu cởi mở, phóng khoáng, có ý thức về hình ảnh trước công chúng, hào phóng nhưng đôi khi quá cường thế',
    timing: 'Tình cảm diễn biến nóng lúc đầu, nguội về sau, nên giữ khoảng cách thích hợp để duy trì sự mới mẻ',
    ni_quote: 'Theo quan điểm Nghê sư: "Thái Dương hóa Kỵ, trên không thấy cha, dưới không thấy con, giữa không thấy chồng" (với nữ mệnh; diễn giải mềm: mười năm đó người phối ngẫu dễ gặp thử thách lớn, cần đồng hành và phòng ngừa rủi ro)',
  },
  '武曲': {
    summary: 'Sao thiên về cô độc, hôn nhân nhiều thử thách, nhìn chung nên kết hôn muộn hơn',
    good: 'Vũ Khúc hóa Lộc: người phối ngẫu có năng lực kiếm tiền, nhưng nam mệnh lại ngại vợ quá giỏi; gặp Lộc Tồn giáp Phụ Bật: hôn nhân vững chắc, có của cải',
    bad: 'Hóa Kỵ: dễ cô đơn, duyên đến muộn, hoặc người phối ngẫu có chuyện sức khỏe cần quan tâm; Vũ Khúc Thất Sát (cung Mão Dậu): hôn nhân nhiều thử thách; gặp tứ sát: dễ bất hòa, nguy cơ ly hôn tăng; Vũ Khúc Phá Quân: gặp sát, Kỵ, hình diệu thì hôn nhân dễ bất lợi',
    spouse_traits: 'Người phối ngẫu cương liệt, độc lập, nói năng thẳng thắn, không giỏi bày tỏ tình cảm, năng lực kinh tế mạnh nhưng tính cách khá cô khắc',
    timing: 'Hệ Vũ Khúc thường được khuyên kết hôn muộn hơn, khi đã ổn định; kết hôn quá sớm dễ gặp trắc trở (mốc "sau 30 tuổi" là quan niệm cũ, chỉ để tham khảo)',
    ni_quote: 'Vũ Khúc hóa Kỵ là sao hình tù, hệ Vũ Khúc hôn nhân nên muộn',
  },
  '天同': {
    summary: 'Người phối ngẫu ôn hòa, ưa hưởng lạc; nên chênh lệch tuổi khá lớn, kết hôn muộn thì cát',
    good: 'Gặp Lộc Tồn hoặc Hóa Lộc: người phối ngẫu ôn hòa có của, gia đình yên ổn; đồng cung Thái Âm: tình cảm dịu dàng ngọt ngào',
    bad: 'Hóa Kỵ: lúc mới đầu tình cảm còn ổn, dần dần nhạt đi, do phối hợp không tốt mà sinh oán trách; gặp nhiều sát tinh: sự lười nhác trở thành gánh nặng',
    spouse_traits: 'Người phối ngẫu ôn hòa, lương thiện, lạc quan dễ chịu, nhưng có thể lười nhác, thiên về chủ nghĩa hưởng lạc',
    timing: 'Cổ thư cho rằng chênh lệch tuổi khá lớn (khoảng 8 tuổi trở lên) thì hợp, không phân biệt bên nào lớn hơn; đây chỉ là gợi ý, quan trọng hơn là hai bên hợp nhịp sống',
  },
  '廉贞': {
    summary: 'Chính tinh nhiều biến động nhất ở cung Phu Thê, hôn nhân dễ gặp thử thách lớn, cần đặc biệt chú ý vun đắp',
    good: 'Liêm Trinh Thiên Phủ (Tý Ngọ): người phối ngẫu ôn hòa thanh tú, tình cảm còn tạm ổn, người phối ngẫu phần nhiều là người làm công ăn lương',
    bad: 'Liêm Trinh Tham Lang: theo cổ thư là tổ hợp nhiều thăng trầm, dễ xa cách hoặc đổ vỡ nếu thiếu nỗ lực vun đắp; Liêm Trinh Phá Quân: tình cảm dễ biến động, nhiều tổn hao (hình tượng "làm mồ giữa nước" của cổ thư); Liêm Trinh Thất Sát: nhiều xa cách, vất vả (hình tượng "chôn thây giữa đường" của cổ thư); Hóa Kỵ: tình cảm quấy nhiễu không dứt, vòng lặp hòa rồi lại vỡ; đồng cung Hỏa Tinh: dù có cát diệu cũng dễ phải sống xa nhau hoặc cần giữ không gian riêng',
    spouse_traits: 'Người phối ngẫu ngoại hình nổi bật, giỏi giao tiếp, giá trị cảm xúc cao nhưng không ổn định; có thể ly nhiều hợp ít',
    timing: 'Cổ thư gợi ý nên có chênh lệch tuổi khá rõ (khoảng 6-12 tuổi) để bổ trợ cho nhau; chỉ để tham khảo, không phân biệt giới',
    ni_quote: 'Theo quan điểm Nghê sư (lời cảnh báo rất mạnh của cổ thư, nên hiểu là tổ hợp nhiều thử thách cần vun đắp chứ không phải định mệnh): "Liêm Trinh Tham Lang / Liêm Trinh Phá Quân tại cung Phu Thê, bất kể nam mệnh hay nữ mệnh, không sinh ly thì tử biệt; Liêm Trinh Thất Sát — chôn thây giữa đường; Liêm Trinh Phá Quân — làm mồ giữa nước"',
  },
  '天府': {
    summary: 'Thiện diệu, tình cảm bình ổn nhưng hơi nhạt; nếu có trắc trở thì thiên về xa cách hơn là biến cố lớn',
    good: 'Gặp Lộc Tồn hoặc Hóa Lộc: tiền tài và lộc vẹn toàn, tình cảm ổn định; tam phương không có sát: vợ chồng yên hòa',
    bad: 'Phụ Bật đơn tinh: dễ có hôn nhân lần hai; gặp tứ sát: tình cảm lạnh nhạt, dễ xa cách hơn',
    spouse_traits: 'Người phối ngẫu nho nhã, sở thích rộng, giữ của có nguyên tắc, năng lực làm việc mạnh nhưng thiên về bảo thủ',
    timing: 'Không ràng buộc đặc biệt về tuổi tác (quy ước theo giới trong sách cũ không áp dụng); tình cảm ổn định nhưng cần chủ động vun đắp',
  },
  '太阴': {
    summary: 'Ưa người phối ngẫu thanh tú dịu dàng; lạc hãm gặp sát thì tình cảm đa đoan',
    good: 'Miếu vượng (Tý đến Ngọ) gặp cát: người phối ngẫu thanh tú, dịu dàng, có thành tựu (cổ thư viết: nam mệnh vợ đẹp; nữ mệnh bản thân xinh đẹp có khí chất)',
    bad: 'Lạc hãm (Mùi đến Hợi): tình cảm dễ đổi, người phối ngẫu sức khỏe kém; Hóa Kỵ (cổ thư đặc biệt lưu ý với nam mệnh): dễ bất hòa giữa người phối ngẫu với mẹ hoặc gia đình mình (quan hệ mẹ chồng nàng dâu), cần khéo điều hòa; gặp Hỏa Linh: tình cảm dễ có biến động lớn',
    spouse_traits: 'Người phối ngẫu dịu dàng thanh tú, tinh tế nhạy cảm, trọng tình cảm, nhưng đôi khi hay cảm tính',
    timing: 'Không có ràng buộc đặc biệt, nhưng khi lạc hãm nên kết hôn muộn',
    ni_quote: 'Theo quan điểm Nghê sư: "Mệnh đàn ông, sợ nhất Thái Âm hóa Kỵ, mẹ chồng nàng dâu bất hòa, vợ với mẹ nhất định không hợp nhau" (diễn giải mềm: cần khéo cân bằng giữa người phối ngẫu và mẹ)',
  },
  '贪狼': {
    summary: 'Đào hoa vượng nhất, hôn nhân dễ biến động, nhiều cám dỗ tình cảm nên cần chú trọng sự thủy chung và tin cậy',
    good: 'Hóa Lộc: người phối ngẫu tài nghệ giỏi, phong tình vạn chủng, tình cảm ngọt ngào (nhưng cám dỗ bên ngoài vẫn còn); gặp Hóa Khoa: nhẹ bớt cám dỗ',
    bad: 'Hóa Kỵ: nhiều hôn nhân lần hai; Tử Vi Tham Lang (Mão Dậu): người phối ngẫu hay đi xa, dễ nảy sinh nghi ngờ hoặc cám dỗ ngoài quan hệ; gặp tứ sát: dễ xa cách; Tham Lang cung Ngọ (võ quan tinh): lại chủ người phối ngẫu làm võ chức, khá ổn định',
    spouse_traits: 'Người phối ngẫu tài nghệ xuất chúng, giao tiếp giỏi, duyên với người khác giới cực tốt, nhưng dục vọng mạnh, khó ràng buộc',
    timing: 'Kết hôn sớm thì tình cảm nhiều biến động, nên kết hôn muộn; trước hôn nhân nên tìm hiểu kỹ và trao đổi cởi mở về các mối quan hệ của nhau',
    ni_quote: 'Tham Lang ngoài việc chỉ sao đào hoa, còn chỉ rượu, sắc, tài, khí, cờ bạc, tất cả đều nằm trong Tham Lang; Tham Lang ở cung Ngọ là võ quan tinh, đừng tùy tiện luận là đào hoa',
  },
  '巨门': {
    summary: 'Nhiều khẩu thiệt thị phi, vợ chồng dễ cãi vã, cần Thái Dương hóa giải',
    good: 'Hội Thái Dương miếu vượng: lại chủ hôn nhân hòa mỹ, tài ăn nói trở thành công cụ giao tiếp; Hóa Lộc: vợ hiền năng, đường tài lộc nhờ vợ mà mở',
    bad: 'Hóa Kỵ: người phối ngẫu hay cằn nhằn, thị phi không dứt; đồng độ Đà La: vợ chồng tự chuốc phiền não; độc thủ không cát: tình cảm bị đè nén, mâu thuẫn sâu kín nhiều',
    spouse_traits: 'Người phối ngẫu ăn nói giỏi, tính hay ghen, coi trọng thể diện, đôi khi quá xét nét, nhưng trong lòng sâu nặng tình cảm',
    timing: 'Không có ràng buộc đặc biệt, nhưng cần chuẩn bị tâm lý cho quá trình giao tiếp và mài giũa lâu dài',
  },
  '天相': {
    summary: 'Lương duyên "thân càng thêm thân", phu xướng phụ tùy, hôn nhân kiểu hợp tác',
    good: 'Gặp Phụ Bật song toàn: tình cảm trung thành, hôn nhân vững chắc; người phối ngẫu ngay thẳng thực tại; Thiên Tướng tam hợp gặp Lộc: tài lộc có thể kỳ vọng',
    bad: 'Phụ Bật đơn tinh: có thể báo hiệu tái hôn; gặp nhiều sát: trong tình cảm bị đè nén ấm ức, không giỏi bày tỏ',
    spouse_traits: 'Người phối ngẫu ngay thẳng thực tại, giữ chữ tín, không thích xung đột, giỏi điều hòa, là bạn đời tuyệt vời',
    timing: 'Phần nhiều phát triển từ quan hệ quen biết như bạn học, đồng nghiệp, hàng xóm; nên vợ chồng cùng hợp tác làm việc',
  },
  '天梁': {
    summary: 'Ưa người phối ngẫu có trách nhiệm cao hoặc lớn tuổi hơn, trước hôn nhân nhiều trắc trở',
    good: 'Gặp Lộc: người phối ngẫu có phúc đức, tình cảm thực tại; tam hợp phương có cát: vun đắp tình cảm vững vàng, lý trí',
    bad: 'Hóa Kỵ hoặc gặp sát: hay cằn nhằn, cưỡng ép thuyết phục, tình cảm xa cách; Thiên Lương đi với Thiên Mã: vợ chồng vì hoàn cảnh mà phân tán; trước hôn nhân dễ thất bại mối tình đầu',
    spouse_traits: 'Người phối ngẫu có trách nhiệm cao, điềm đạm chín chắn, giỏi nói lý lẽ, nhưng thỉnh thoảng có khuynh hướng giảng đạo',
    timing: 'Trước hôn nhân nhiều trắc trở là chuyện thường, một khi kết hôn lại vững chắc; không có sát thì sau hôn nhân tình duyên càng sâu',
  },
  '七杀': {
    summary: '"Uyên khâm bán lãnh" (chăn uyên ương lạnh một nửa) — hay xa cách, nên kết hôn muộn hơn',
    good: 'Miếu vượng (cung Dần Thân): người phối ngẫu tuy cương cường nhưng trung thành, một khi đã dấn thân thì dốc toàn lực; Hóa Lộc tương trợ: giảm bớt cô khắc',
    bad: 'Gặp sát: bề ngoài tình cảm hòa thuận, trong lòng bất mãn, dễ có hôn nhân lần hai (các quy ước cũ về vợ lẽ, vợ kế là quan niệm lỗi thời, không áp dụng); cung Mão Dậu (Vũ Khúc Thất Sát): hôn nhân nhiều thử thách nhất',
    spouse_traits: 'Người phối ngẫu cương cường, cô độc, nhất kiến chung tình nhanh, rời đi cũng nhanh, yêu nóng lạnh đều nhanh',
    timing: 'Đều thiên về kết hôn muộn hơn, khi tâm tính đã chín chắn thì hôn nhân khá vững; kết hôn quá sớm dễ nhiều va chạm (mốc "sau 30 tuổi" là quan niệm cũ, chỉ để tham khảo)',
    ni_quote: 'Thất Sát cư phu thê mà uyên khâm bán lãnh (cổ phú). Theo quan điểm Nghê sư: "nếu anh cưới người vợ có Thất Sát nhập mệnh thì coi như hỏng một nửa, rất mệt, cỏ cây đều là binh lính" (lời nói cường điệu; diễn giải mềm: người phối ngẫu cương cường, hai bên cần biết nhường nhịn và giữ ranh giới rõ ràng)',
  },
  '破军': {
    summary: 'Sao có sức biến động mạnh nhất với hôn nhân, theo đuổi tình cảm tự do không ràng buộc',
    good: 'Hóa Lộc: phá rồi mới lập, tình cảm trải qua trắc trở lại có thể đi đến cuối cùng; Anh tinh nhập miếu: người phối ngẫu anh tuấn có cá tính',
    bad: 'Hóa Kỵ: biến động mạnh, dễ có thêm một mối quan hệ khác hoặc chọn không kết hôn; Tử Vi Phá Quân (Sửu Mùi): dù không gặp sát cũng nhiều va chạm, gặp sát thì dễ xa cách; với Liêm Trinh: tình cảm dễ tổn hao (hình tượng "làm mồ giữa nước" của cổ thư); sau trung niên có xu hướng mỗi người một không gian riêng',
    spouse_traits: 'Người phối ngẫu theo đuổi tự do, không thích ràng buộc, dám đột phá, nhưng quan niệm hôn nhân mỏng, cả đời biến động nhiều',
    timing: 'Trước hôn nhân dễ nhất kiến chung tình hoặc kết hôn vội vàng, nên kéo dài thời gian tìm hiểu rồi hãy quyết định',
    ni_quote: 'Theo quan điểm Nghê sư: "Liêm Trinh Phá Quân tại cung Phu Thê, làm mồ giữa nước; Phá Quân là sao có sức phá hoại hôn nhân mạnh nhất" (diễn giải mềm: tổ hợp nhiều biến động, cần nhiều kiên nhẫn và cam kết)',
  },
};

// ─── Đoán ngữ đầy đủ của Tứ Hóa tại cung Phu Thê ──────────────────────

export const SIHUA_IN_FUQI_GU = {
  '化禄': 'Có duyên phận bẩm sinh với người phối ngẫu, người phối ngẫu tính lạc quan, sau hôn nhân tình cảm càng tốt, người phối ngẫu ngày càng biết kiếm tiền, duyên phận sâu đậm; tự hóa Lộc thì tiền đến tiền đi, tình cảm có nhưng khó giữ',
  '化权': 'Hôn nhân phần nhiều do chủ động tranh thủ mà có, người phối ngẫu nắm quyền quyết định, phần lớn việc do người phối ngẫu tự quyết, cần học cách buông tay; hôn nhân kiểu tranh thủ, càng cưỡng cầu càng khó được',
  '化科': 'Xem như tiểu Lộc, có thể hòa thuận với người phối ngẫu, có duyên quý nhân, lợi cho yêu đương kết hôn; Khoa ở cung Phu Thê chủ người phối ngẫu có danh tiếng hoặc kỹ năng chuyên môn',
  '化忌': 'Duyên nợ nhiều thử thách trong hôn nhân; kết hôn quá sớm dễ gặp trắc trở nên cân nhắc kết hôn muộn hơn, hoặc không kết hôn nếu thấy phù hợp; người phối ngẫu có thể có điều trách móc hay kỳ vọng với bản thân, cần trao đổi cởi mở; Hóa Kỵ xung cung Phu Thê thì thử thách nặng hơn, dễ xa cách hoặc khủng hoảng nên càng cần chú ý vun đắp',
};

// ─── Phương pháp luận cốt lõi của hợp bàn ─────────────────────────────────────────

export const HEMING_METHODOLOGY = `
## Khung phân tích cốt lõi của hợp bàn (hệ thống Nghê Hải Hạ + tổng hợp «Tử Vi Đẩu Số Toàn Thư»; các nhận định cổ thư bên dưới là xu hướng cần lưu ý, không phải phán quyết)

### Một. Nguyên tắc song cung tham chiếu (cách đoán hôn nhân quan trọng nhất của Nghê Hải Hạ)

**Khẩu quyết cốt lõi: "Xem hôn nhân mà chỉ xem cung Phu Thê là sai lớn, nhất định phải xem đồng thời cung Phúc Đức."**

- **Cung Phu Thê**: xem tinh tính, ngoại hình, tính cách của người phối ngẫu và mô thức tương tác
- **Cung Phúc Đức**: đại diện tình cảm sâu tầng của vợ chồng, hôn nhân có bền lâu hay không
- **Án lệ của Nghê sư**: "Có người cung Phu Thê rất tốt, cung Phúc Đức rất tệ, tan! Vợ chồng sẽ tan." (theo quan điểm Nghê sư; diễn giải mềm: nếu nền tảng tình cảm sâu tầng yếu thì dù bề ngoài hợp vẫn dễ rạn nứt, cần chú ý vun đắp chứ không phải định mệnh)

**Vì vậy, khi hợp bàn bắt buộc phân tích đồng thời cho cả hai bên: cung Mệnh + cung Phu Thê + cung Phúc Đức**

---

### Hai. Tiêu chuẩn phán đoán "thiên tác chi hợp"

**Xứng đôi cấp cao nhất (thiên tác chi hợp)**:
- Chủ tinh cung Phu Thê của bên A = chủ tinh cung Mệnh của bên B
- Chủ tinh cung Phu Thê của bên B = chủ tinh cung Mệnh của bên A
- Hai bên tương ứng lẫn nhau thì rất hiếm gặp, được xem là mức xứng đôi cao nhất; dù vậy vẫn cần cả hai cùng vun đắp

**Lương duyên cấp kế**:
- Chủ tinh cung Phu Thê của một bên = chủ tinh cung Mệnh của đối phương (tương ứng một chiều)
- Ngũ hành tinh tính cung Mệnh của hai bên tương sinh (như mệnh Mộc hợp mệnh Thổ, mệnh Thổ hợp mệnh Thủy)
- Đại hạn của hai bên cùng đi vào vận vượng

**Tổ hợp hung triệu**:
- Hai bên hóa Kỵ xung cung Mệnh của nhau (oan gia của nhau)
- Một bên hóa Kỵ phi nhập cung Phu Thê của bên kia (gây tổn hại hôn nhân cho đối phương)
- Cung Phu Thê của cả hai bên đều có trọng sát mà không có cát tinh

---

### Ba. Phương pháp năm bước hợp bàn đầy đủ

**Bước một: đánh giá nền tảng mệnh cách của hai bên**
- Cách cục cung Mệnh của hai bên có xứng đôi không (cùng loại hay bổ sung)
- Trọng điểm xem: sự phối hợp tinh tính của cung Mệnh + cung Thân + cung Phúc Đức
- Cần lưu ý: cả hai bên đều là cách Sát Phá Lang (hai hổ tranh nhau); hoặc một mạnh một yếu chênh lệch quá lớn

**Bước hai: tham chiếu chéo cung Phu Thê**
- Chủ tinh cung Phu Thê của bên A → có tương ứng với sao cung Mệnh/tam hợp phương của bên B không?
- Chủ tinh cung Phu Thê của bên B → có tương ứng với sao cung Mệnh/tam hợp phương của bên A không?
- Trạng thái Tứ Hóa của cung Phu Thê mỗi bên (Hóa Lộc/Hóa Kỵ ảnh hưởng lớn nhất)

**Bước ba: phân tích tinh tượng Thái Dương Thái Âm**
- Quy ước cổ thư: nữ mệnh lấy Thái Dương đại diện chồng, nam mệnh lấy Thái Âm đại diện vợ. Khi luận, áp theo vai trò trong quan hệ chứ không theo giới tính (hai người cùng giới vẫn luận bình thường): Thái Dương ứng với người nâng đỡ, chủ động đảm đương; Thái Âm ứng với người chăm sóc, nuôi dưỡng
- Thái Dương miếu vượng = nâng đỡ người phối ngẫu; lạc hãm hóa Kỵ = dễ gây áp lực, thử thách (cổ thư gọi là khắc phu)
- Thái Âm miếu vượng = người phối ngẫu thanh tú, hiền hòa; hóa Kỵ = dễ bất hòa giữa người phối ngẫu và mẹ hoặc gia đình (mẹ chồng nàng dâu), cần khéo điều hòa
- Trạng thái của hai sao này trong bàn của hai bên ảnh hưởng trực tiếp đến chất lượng hôn nhân

**Bước bốn: tham chiếu chéo phi hóa Tứ Hóa (kỹ thuật cao cấp)**
- Thiên can năm sinh của bên A → tìm các sao Tứ Hóa → các sao này rơi vào cung nào trong bàn bên B
  - Hóa Lộc phi nhập cung Mệnh/cung Tài Bạch của bên B: có trợ giúp tích cực cho bên B
  - Hóa Kỵ phi nhập cung Phu Thê của bên B: gây tổn hại hôn nhân cho bên B
  - Hóa Kỵ phi nhập cung Mệnh của bên B: bản thân gây áp lực cho đối phương
- Thiên can năm sinh của bên B → phân tích ngược chiều cho bên A
- Hình thành "phi hóa hỗ tham", phán đoán "loại duyên phận" hai chiều

**Bước năm: phân tích đồng bộ đại hạn**
- Đại hạn hiện tại của hai bên có cùng đi vào vận vượng không: cùng vượng = thời cơ tốt nhất, cùng suy = cùng đối mặt thử thách
- Một bên vượng một bên suy: cần có ý thức cân bằng trạng thái hai bên
- Tam hợp phương lưu niên có đào hoa tinh tụ tập: năm đó là thời cơ kết hôn tốt

---

### Bốn. Phán đoán loại duyên phận

| Loại hóa duyên | Đặc trưng |
|---------|------|
| Hóa Lộc dẫn động | Chính duyên, tình yêu đích thực, tình cảm ngọt ngào suôn sẻ |
| Hóa Quyền dẫn động | Tình cảm chủ động tranh thủ, có sức căng, có bên làm chủ |
| Hóa Khoa dẫn động | Duyên phận hòa thuận, tôn trọng lẫn nhau, kiểu bách niên giai lão |
| Hóa Kỵ dẫn động | Nghịch duyên/oan gia, dày vò nhau nhưng khó chia lìa, cần tu hành mới hóa giải được |
| Hai bên cùng hóa Kỵ lẫn nhau | Kiểu "oan gia ngõ hẹp", tình cảm mãnh liệt nhưng đau khổ song hành, kiểu nợ kiếp trước |

---

### Năm. Phương pháp ba tầng phán đoán thời điểm kết hôn

**Tầng một: cách cục bản mệnh bàn**
- Cung Phu Thê không có sát: nên kết hôn sớm
- Cung Phu Thê có sát không có cát: nên kết hôn muộn hơn, khi đã chín chắn (các mốc tuổi theo giới trong sách cũ như nam từ 30, nữ từ 27 là quan niệm lỗi thời, không áp dụng)
- Vũ Khúc, Liêm Trinh, Thất Sát, Phá Quân tại cung Phu Thê: đều thiên về kết hôn muộn hơn

**Tầng hai: đại hạn**
- Cung Phu Thê của đại hạn nhiều cát tinh: mười năm đó có cơ hội kết hôn
- Cung Phu Thê của đại hạn hóa Kỵ: mười năm đó tình cảm bị cản trở

**Tầng ba: lưu niên**
- Hồng Loan, Thiên Hỷ nhập cung Mệnh hoặc cung Phu Thê: năm đó hôn luyến có động
- Cung vị lưu niên rơi vào cung Phu Thê: năm đó hôn nhân là trọng điểm
- Tam hợp phương lưu niên đào hoa tinh hội tụ: năm đó nhiều cơ duyên tình cảm

---

### Sáu. Tình hình kết hôn theo từng cung vị

| Cung vị lưu niên | Tình hình kết hôn |
|---------|---------|
| Cung Phu Thê | Tình cảm phát triển bình thường rồi kết hôn |
| Cung Mệnh | Tự mình chủ động ra tay để kết hôn |
| Cung Tử Nữ | Kết hôn vì có con (lên xe trước bù vé sau) |
| Cung Điền Trạch | Kết hôn vì lý do gia đình, nhà cửa |
| Cung Phụ Mẫu | Vâng lệnh cha mẹ, do bậc trưởng bối giới thiệu |

---

### Bảy. Dấu hiệu cụ thể của khắc phu/khắc thê

**Mệnh khắc phu (không phải nghĩa truyền thống), định nghĩa của Nghê sư**:
> "Cô gái khắc chồng, là người vợ đi phía trước, người chồng theo sau đầu đầy mồ hôi xách đủ thứ túi lớn túi nhỏ trả tiền, khó khăn lắm mới đợi được xe, chồng còn phải mở cửa cho vợ. Đó gọi là khắc phu."
> "Vượng phu, là người vợ khiến chồng hoàn toàn không phải lo lắng gì phía sau."

**Dấu hiệu cụ thể** (theo quy ước cổ thư, chỉ là xu hướng cần lưu ý):
- Cung Phu Thê có Liêm Trinh + Tham Lang/Phá Quân/Thất Sát (tổ hợp tam hung)
- Thái Dương lạc hãm hóa Kỵ (nữ mệnh)
- Thái Âm hóa Kỵ (nam mệnh)
- Cung Phu Thê tứ sát tụ đủ không có cát tinh
- Quả Tú, Cô Thần nhập cung Mệnh hoặc cung Phu Thê
- Phá Quân hãm tại cung Phúc Đức + Liêm Trinh bình (cách "làm mồ giữa nước")

---

### Tám. Phán đoán hợp bàn hợp tác sự nghiệp

**Cung vị tham chiếu chính**:
- Cung Quan Lộc: tinh tính cung sự nghiệp của hai bên có tương hợp không
- Cung Huynh Đệ và cung Giao Hữu (Nô Bộc): đại diện quan hệ hợp tác, hùn hạp; xem riêng từng cung rồi đối chiếu
- Cung Phúc Đức: có thể đồng cam cộng khổ không

**Cát tượng hợp tác sự nghiệp**:
- Cung Mệnh của hai bên bổ sung nhau (một người mưu một người hành)
- Hóa Lộc của cung Quan Lộc một bên phi nhập cung Quan Lộc của bên kia
- Cung Huynh Đệ có Lộc Tồn, không có Hóa Kỵ xung

**Hung tượng hợp tác sự nghiệp**:
- Hóa Kỵ của hai bên xung nhau vào cung Quan Lộc
- Hóa Kỵ cung Mệnh của đối phương phi nhập cung Tài Bạch của mình (đối phương tiêu hao tiền của mình)
- Cự Môn tại cung Huynh Đệ/cung Giao Hữu: Nghê sư: "Cự Môn ở cung bạn bè, đại diện hợp tác với bạn bè thì bạn bè thành kẻ thù"

---

### Chín. Các loại tương quan tình cảm (đoán nhanh tính tương hợp của mệnh cách)

| Tổ hợp hai bên | Tính tương hợp | Giải thích |
|---------|-------|------|
| Tử Vi + Thiên Phủ | ★★★★★ | Đế tinh gặp tài khố, thành toàn lẫn nhau, ổn định nhất |
| Thiên Tướng + sao bất kỳ | ★★★★ | Ấn tinh tá tài, Thiên Tướng thích ứng mạnh |
| Thiên Lương + Thiên Đồng | ★★★★ | Chín chắn và ôn hòa bổ sung nhau, kiểu bách niên giai lão |
| Thái Dương + Thái Âm | ★★★★ | Nhật nguyệt tịnh minh, bổ sung kinh điển, âm dương điều hòa |
| Thất Sát + Thất Sát | ★★ | Hai hổ tranh nhau, tia lửa lớn, mâu thuẫn nhiều |
| Phá Quân + Phá Quân | ★★ | Song phá, phá hoại lẫn nhau, hôn nhân bất ổn |
| Liêm Trinh + Thất Sát/Phá Quân | ★ | Hai trong tổ hợp tam hung, nhiều thử thách nhất, cần rất nhiều nỗ lực vun đắp |
| Sát Phá Lang + Cơ Nguyệt Đồng Lương | ★★★ | Động tĩnh bổ sung, nhưng cần mài giũa, một bên khai phá một bên thủ thành |
| Tử Phá + Liêm Phủ | ★★★★ | Cách cục tương đương, hấp dẫn lẫn nhau |
| Vũ Khúc + Thiên Đồng | ★★★ | Cương nhu tương tế, Vũ Khúc thu liễm gặp Thiên Đồng ôn hòa, có thể bổ sung |

---

### Mười. Tổng hợp danh ngôn cốt lõi về hợp bàn của Nghê Hải Hạ

(Các câu dưới đây là lời cổ thư/Nghê sư, nhiều câu mang giọng cảnh báo mạnh; khi diễn giải cho người dùng phải chuyển thành xu hướng và gợi ý vun đắp, không dùng như phán quyết.)

1. **"Xem hôn nhân mà chỉ xem cung Phu Thê là sai lớn, nhất định phải xem đồng thời cung Phúc Đức."**
2. **"Liêm Trinh Tham Lang/Liêm Trinh Phá Quân tại cung Phu Thê, bất kể nam mệnh hay nữ mệnh, không sinh ly thì tử biệt."** (theo quan điểm Nghê sư; hiểu mềm: tổ hợp nhiều thử thách, cần nhiều nỗ lực vun đắp)
3. **"Liêm Trinh Thất Sát — chôn thây giữa đường; Liêm Trinh Phá Quân — làm mồ giữa nước."** Đây là hình tượng cảnh báo của cổ thư về mức độ thử thách của các tổ hợp Liêm Trinh tại cung Phu Thê, không phải dự đoán; nên diễn giải thành xu hướng nhiều thăng trầm cần vun đắp
4. **"Thái Dương hóa Kỵ, trên không thấy cha, dưới không thấy con, giữa không thấy chồng."** (theo quan điểm Nghê sư, với nữ mệnh; hiểu mềm: mười năm đó người phối ngẫu dễ gặp thử thách lớn, cần đồng hành và phòng ngừa rủi ro)
5. **"Mệnh đàn ông, sợ nhất Thái Âm hóa Kỵ, mẹ chồng nàng dâu bất hòa, vợ với mẹ nhất định không hợp nhau."** (hiểu mềm: cần khéo cân bằng giữa người phối ngẫu và mẹ)
6. **"Vượng phu, là người vợ khiến chồng hoàn toàn không phải lo lắng gì phía sau; khắc phu là tình cảm quá tốt, hoàn toàn lấy đối phương làm chính."**
7. **"Cự Môn ở cung bạn bè, hợp tác với bạn bè thì bạn bè thành kẻ thù."**
8. **"Nếu anh cưới người vợ có Thất Sát nhập mệnh thì coi như hỏng một nửa, rất mệt, cỏ cây đều là binh lính."** (lời nói cường điệu; hiểu mềm: người phối ngẫu cương cường, cần biết nhường nhịn và giữ ranh giới rõ ràng)
`;

// ─── Bảng phụ trợ phán đoán hôn nhân ─────────────────────────────────────────

export const MARRIAGE_STARS_BRIEF: Record<string, string> = {
  '红鸾': 'Chính duyên hôn luyến, nhập cung Mệnh/Thân thì chủ động kết hôn; lưu niên gặp Hồng Loan thì năm đó hôn luyến có động',
  '天喜': 'Hôn hỷ, cùng Hồng Loan dẫn động lẫn nhau, chủ chuyện vui đến',
  '天姚': 'Đào hoa tài nghệ, cơ duyên tình cảm; trong hôn luyến gặp Thiên Diêu dễ có cuộc gặp gỡ lãng mạn',
  '咸池': 'Đào hoa mạnh, chú ý tình cảm rối ren; gặp Tham Lang thì đào hoa vượng nhất',
  '孤辰': 'Sao cô độc (cổ thư thường gắn với nam mệnh), nhập cung Mệnh thì thiên về độc lập, nhập cung Phu Thê thì duyên có phần mỏng, cần chủ động gắn kết',
  '寡宿': 'Sao cô độc (cổ thư thường gắn với nữ mệnh), nhập cung Mệnh hoặc cung Phu Thê thì hôn nhân kém thuận, ít gặp nhiều xa, cần chủ động gắn kết',
  '天哭': 'Nhiều ưu sầu, nhập cung Phu Thê thì dễ có chuyện đáng lo về người phối ngẫu, cần quan tâm sức khỏe và tinh thần',
  '天虚': 'Sao hao hư, nhập cung Phu Thê chủ tình cảm hư hao',
  '天巫': 'Kết hôn muộn, di sản, tôn giáo; nhập cung Phu Thê thiên về kết hôn muộn thì thuận hơn, kết hôn sớm dễ nhiều trắc trở',
};

export const HEMING_SCORE_CRITERIA = {
  '五星': 'Cung Phu Thê của hai bên chiếu nhau thành thiên tác chi hợp, Tứ Hóa bổ ích lẫn nhau, đại hạn cùng đi vào vận vượng, cung Phúc Đức hai bên đều cát',
  '四星': 'Cung Phu Thê của một bên tương ứng cung Mệnh của đối phương, Tứ Hóa chủ yếu là Lộc Khoa, nền tảng tình cảm vững chắc',
  '三星': 'Mệnh cách xứng đôi nhưng mỗi bên có góc cạnh, cần mài giũa, xét lâu dài thì ổn định',
  '二星': 'Cung Phu Thê mỗi bên có sát tinh, Hóa Kỵ có xung, tình cảm thăng trầm lớn, cần hai bên chủ động vun đắp',
  '一星': 'Hung tinh tụ hội cung Phu Thê, hoặc tổ hợp tam hung của Liêm Trinh, nhiều thử thách lớn, cần rất nhiều nỗ lực vun đắp và trao đổi cởi mở; điểm thấp chỉ là xu hướng chứ không phải kết luận',
};
