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
  },
  heming: {
    backLabel: 'Quay lại trang chủ',
    resultLabel: 'Kết quả phân tích hợp bàn',
    inputLabel: 'Câu hỏi tiếp theo về hợp bàn',
    placeholder: 'Hỏi tiếp, ví dụ: năm nào là then chốt?',
    presetsLabel: 'Gợi ý câu hỏi',
  },
} as const;
