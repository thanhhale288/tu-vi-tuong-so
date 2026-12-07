/**
 * Chuỗi UI bổ sung cho đợt chỉnh responsive / UX toàn site (ui_site).
 * Tách riêng để không đụng các file i18n đang được agent khác sửa.
 */
export const UX_SITE = {
  chartScrollHint: 'Vuốt ngang để xem đủ 12 cung',
  chartScrollLabel: 'Lá số 12 cung, cuộn ngang được',
  close: 'Đóng',
  yearLabel: (y: number) => `Năm ${y}`,
} as const;
