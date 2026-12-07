/**
 * Chuỗi giao diện bổ sung cho các khu vực AI (luận giải, chat, hợp bàn):
 * thông báo lỗi theo mã HTTP, ghi chú gián đoạn, nhãn trợ năng (aria).
 */
export const UX_AI = {
  errors: {
    notConfigured: 'Tính năng AI chưa được cấu hình trên máy chủ.',
    rateLimited: (minutes?: number) =>
      minutes && minutes > 0
        ? `Bạn gửi quá nhiều yêu cầu, vui lòng thử lại sau ${minutes} phút.`
        : 'Bạn gửi quá nhiều yêu cầu, vui lòng thử lại sau ít phút.',
    badRequest: 'Dữ liệu lá số không hợp lệ, hãy xếp lại lá số.',
    generic: 'Luận giải gặp sự cố, bạn hãy thử lại.',
    retry: 'Thử lại',
  },
  interrupted: 'Phản hồi bị gián đoạn, hãy thử lại',
  /** Ô nhập nhiều dòng dùng chung */
  input: {
    enterHint: 'Enter để gửi · Shift+Enter xuống dòng',
  },
  insight: {
    topicsLabel: 'Chủ đề luận giải',
    answersLabel: 'Kết quả luận giải AI',
    inputLabel: 'Câu hỏi bổ sung về lá số',
  },
  chat: {
    answersLabel: 'Cuộc trò chuyện với AI luận giải',
    inputLabel: 'Câu hỏi về lá số',
    presetsLabel: 'Gợi ý câu hỏi',
    waiting: 'Đang chờ phản hồi…',
    /** Gợi ý về vận năm, nối thêm vào VI.chat.presets */
    extraPresets: ['Năm nay của tôi thế nào?', 'Năm sau có gì cần lưu ý?'],
  },
  /** Luận vận hạn theo đại hạn / lưu niên đang xem trên lá số (gửi kèm focus cho máy chủ) */
  time: {
    yearButton: (year: number) => `Lưu niên ${year}`,
    daxianButton: 'Đại hạn hiện tại',
    /** Mục ngắn nối vào cuối các prompt chủ đề */
    thisYearSection: (year: number, ganzhi: string) =>
      `**【Vận năm nay】**
Một đến hai câu về vận lưu niên năm ${year} (${ganzhi}) liên quan đến chủ đề này, dựa vào dữ liệu vận hạn đã cung cấp.`,
    yearPrompt: (year: number, ganzhi: string) =>
      `Hãy luận vận lưu niên năm ${year} (${ganzhi}) của lá số này, dựa vào dữ liệu vận hạn đã cung cấp (đại hạn hiện tại, cung lưu Mệnh, tứ hóa lưu niên của năm ${year}). Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Tổng quan năm ${year} (${ganzhi})】**
Khí tượng chung của năm và mối liên hệ với đại hạn đang đi.

**【Cung lưu Mệnh và tam phương】**
Lưu Mệnh rơi vào cung nào, tam phương tứ chính được hỗ trợ hay xung phá.

**【Tứ hóa lưu niên】**
Lộc · Quyền · Khoa · Kỵ của năm rơi vào đâu, tác động ra sao.

**【Tình cảm – Sự nghiệp – Tài lộc – Sức khỏe】**
Mỗi mảng một đến hai câu.

**【Tháng cần lưu ý】**
Các tháng âm lịch thuận lợi và các tháng cần thận trọng.

**【Lời khuyên】**
Việc nên làm, việc nên tránh trong năm ${year}.`,
    daxianPrompt: (span: string | null, palace: string | null) =>
      `Hãy luận vận đại hạn hiện tại của lá số này${span ? ` (${span})` : ''}${palace ? `, đại hạn đang đóng ở cung ${palace}` : ''}, dựa vào dữ liệu vận hạn đã cung cấp. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Tổng quan đại hạn】**
Khí tượng chung của giai đoạn mười năm này.

**【Cung đại hạn Mệnh và tam phương】**
Đại hạn Mệnh rơi vào cung nào, tam phương tứ chính được hỗ trợ hay xung phá.

**【Tứ hóa đại hạn】**
Lộc · Quyền · Khoa · Kỵ của đại hạn rơi vào đâu, tác động ra sao.

**【Tình cảm – Sự nghiệp – Tài lộc – Sức khỏe】**
Mỗi mảng một đến hai câu.

**【Giai đoạn cần lưu ý】**
Những năm thuận lợi và những năm cần thận trọng trong đại hạn.

**【Lời khuyên】**
Việc nên làm, việc nên tránh trong đại hạn này.`,
  },
  heming: {
    backLabel: 'Quay lại trang chủ',
    resultLabel: 'Kết quả phân tích hợp bàn',
    inputLabel: 'Câu hỏi tiếp theo về hợp bàn',
    placeholder: 'Hỏi tiếp, ví dụ: năm nào là then chốt?',
    presetsLabel: 'Gợi ý câu hỏi',
  },
} as const;
