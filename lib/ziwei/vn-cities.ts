import type { ProvinceInfo } from './cities';

/** Tỉnh/thành Việt Nam + kinh độ (Đông) để hiệu chỉnh giờ mặt trời thật.
 *  Giờ chuẩn VN = UTC+7 → kinh tuyến chuẩn 105°E.
 */
export const VN_PROVINCES: ProvinceInfo[] = [
  {
    name: 'Hà Nội',
    cities: [
      { name: 'Hoàn Kiếm', longitude: 105.85 },
      { name: 'Ba Đình', longitude: 105.84 },
      { name: 'Đống Đa', longitude: 105.83 },
      { name: 'Hai Bà Trưng', longitude: 105.86 },
      { name: 'Cầu Giấy', longitude: 105.79 },
      { name: 'Thanh Xuân', longitude: 105.80 },
      { name: 'Hoàng Mai', longitude: 105.85 },
      { name: 'Long Biên', longitude: 105.89 },
      { name: 'Tây Hồ', longitude: 105.82 },
      { name: 'Nam Từ Liêm', longitude: 105.77 },
      { name: 'Bắc Từ Liêm', longitude: 105.76 },
      { name: 'Hà Đông', longitude: 105.77 },
    ],
  },
  {
    name: 'TP. Hồ Chí Minh',
    cities: [
      { name: 'Quận 1', longitude: 106.70 },
      { name: 'Quận 3', longitude: 106.68 },
      { name: 'Quận 4', longitude: 106.70 },
      { name: 'Quận 5', longitude: 106.67 },
      { name: 'Quận 7', longitude: 106.72 },
      { name: 'Quận 10', longitude: 106.67 },
      { name: 'Bình Thạnh', longitude: 106.71 },
      { name: 'Phú Nhuận', longitude: 106.68 },
      { name: 'Tân Bình', longitude: 106.65 },
      { name: 'Tân Phú', longitude: 106.63 },
      { name: 'Gò Vấp', longitude: 106.67 },
      { name: 'Thủ Đức', longitude: 106.75 },
      { name: 'Bình Tân', longitude: 106.61 },
      { name: 'Nhà Bè', longitude: 106.71 },
      { name: 'Củ Chi', longitude: 106.49 },
      { name: 'Hóc Môn', longitude: 106.60 },
    ],
  },
  {
    name: 'Đà Nẵng',
    cities: [
      { name: 'Hải Châu', longitude: 108.22 },
      { name: 'Thanh Khê', longitude: 108.19 },
      { name: 'Sơn Trà', longitude: 108.25 },
      { name: 'Ngũ Hành Sơn', longitude: 108.26 },
      { name: 'Liên Chiểu', longitude: 108.15 },
      { name: 'Cẩm Lệ', longitude: 108.21 },
    ],
  },
  {
    name: 'Hải Phòng',
    cities: [
      { name: 'Hồng Bàng', longitude: 106.68 },
      { name: 'Ngô Quyền', longitude: 106.70 },
      { name: 'Lê Chân', longitude: 106.68 },
      { name: 'Hải An', longitude: 106.75 },
      { name: 'Kiến An', longitude: 106.63 },
      { name: 'Đồ Sơn', longitude: 106.80 },
    ],
  },
  {
    name: 'Cần Thơ',
    cities: [
      { name: 'Ninh Kiều', longitude: 105.78 },
      { name: 'Bình Thủy', longitude: 105.74 },
      { name: 'Cái Răng', longitude: 105.79 },
      { name: 'Ô Môn', longitude: 105.62 },
    ],
  },
  {
    name: 'Huế',
    cities: [
      { name: 'TP. Huế', longitude: 107.59 },
      { name: 'Hương Thủy', longitude: 107.65 },
      { name: 'Hương Trà', longitude: 107.48 },
    ],
  },
  {
    name: 'Khánh Hòa',
    cities: [
      { name: 'Nha Trang', longitude: 109.19 },
      { name: 'Cam Ranh', longitude: 109.16 },
      { name: 'Ninh Hòa', longitude: 109.09 },
    ],
  },
  {
    name: 'Lâm Đồng',
    cities: [
      { name: 'Đà Lạt', longitude: 108.44 },
      { name: 'Bảo Lộc', longitude: 107.80 },
      { name: 'Đức Trọng', longitude: 108.37 },
    ],
  },
  {
    name: 'Đồng Nai',
    cities: [
      { name: 'Biên Hòa', longitude: 106.82 },
      { name: 'Long Khánh', longitude: 107.24 },
      { name: 'Nhơn Trạch', longitude: 106.88 },
    ],
  },
  {
    name: 'Bình Dương',
    cities: [
      { name: 'Thủ Dầu Một', longitude: 106.66 },
      { name: 'Dĩ An', longitude: 106.77 },
      { name: 'Thuận An', longitude: 106.72 },
    ],
  },
  {
    name: 'Bà Rịa - Vũng Tàu',
    cities: [
      { name: 'Vũng Tàu', longitude: 107.08 },
      { name: 'Bà Rịa', longitude: 107.18 },
      { name: 'Phú Mỹ', longitude: 107.05 },
    ],
  },
  {
    name: 'Quảng Ninh',
    cities: [
      { name: 'Hạ Long', longitude: 107.07 },
      { name: 'Cẩm Phả', longitude: 107.36 },
      { name: 'Uông Bí', longitude: 106.77 },
      { name: 'Móng Cái', longitude: 107.97 },
    ],
  },
  {
    name: 'Thanh Hóa',
    cities: [
      { name: 'TP. Thanh Hóa', longitude: 105.77 },
      { name: 'Sầm Sơn', longitude: 105.91 },
      { name: 'Bỉm Sơn', longitude: 105.86 },
    ],
  },
  {
    name: 'Nghệ An',
    cities: [
      { name: 'Vinh', longitude: 105.69 },
      { name: 'Cửa Lò', longitude: 105.73 },
      { name: 'Thái Hòa', longitude: 105.48 },
    ],
  },
  {
    name: 'Hà Tĩnh',
    cities: [
      { name: 'TP. Hà Tĩnh', longitude: 105.91 },
      { name: 'Hồng Lĩnh', longitude: 105.71 },
      { name: 'Kỳ Anh', longitude: 106.30 },
    ],
  },
  {
    name: 'Quảng Nam',
    cities: [
      { name: 'Tam Kỳ', longitude: 108.48 },
      { name: 'Hội An', longitude: 108.33 },
      { name: 'Điện Bàn', longitude: 108.25 },
    ],
  },
  {
    name: 'Quảng Ngãi',
    cities: [
      { name: 'TP. Quảng Ngãi', longitude: 108.79 },
      { name: 'Đức Phổ', longitude: 108.96 },
    ],
  },
  {
    name: 'Bình Định',
    cities: [
      { name: 'Quy Nhơn', longitude: 109.22 },
      { name: 'An Nhơn', longitude: 109.11 },
    ],
  },
  {
    name: 'Gia Lai',
    cities: [
      { name: 'Pleiku', longitude: 108.00 },
      { name: 'An Khê', longitude: 108.66 },
    ],
  },
  {
    name: 'Đắk Lắk',
    cities: [
      { name: 'Buôn Ma Thuột', longitude: 108.05 },
      { name: 'Buôn Hồ', longitude: 108.27 },
    ],
  },
  {
    name: 'An Giang',
    cities: [
      { name: 'Long Xuyên', longitude: 105.43 },
      { name: 'Châu Đốc', longitude: 105.12 },
    ],
  },
  {
    name: 'Kiên Giang',
    cities: [
      { name: 'Rạch Giá', longitude: 105.08 },
      { name: 'Hà Tiên', longitude: 104.49 },
      { name: 'Phú Quốc', longitude: 103.98 },
    ],
  },
  {
    name: 'Lào Cai',
    cities: [
      { name: 'TP. Lào Cai', longitude: 103.97 },
      { name: 'Sa Pa', longitude: 103.84 },
    ],
  },
  {
    name: 'Điện Biên',
    cities: [
      { name: 'Điện Biên Phủ', longitude: 103.02 },
    ],
  },
  {
    name: 'Sơn La',
    cities: [
      { name: 'TP. Sơn La', longitude: 103.91 },
    ],
  },
  {
    name: 'Thái Nguyên',
    cities: [
      { name: 'TP. Thái Nguyên', longitude: 105.84 },
      { name: 'Sông Công', longitude: 105.87 },
    ],
  },
  {
    name: 'Bắc Ninh',
    cities: [
      { name: 'TP. Bắc Ninh', longitude: 106.07 },
      { name: 'Từ Sơn', longitude: 105.96 },
    ],
  },
  {
    name: 'Hải Dương',
    cities: [
      { name: 'TP. Hải Dương', longitude: 106.33 },
      { name: 'Chí Linh', longitude: 106.39 },
    ],
  },
  {
    name: 'Nam Định',
    cities: [
      { name: 'TP. Nam Định', longitude: 106.17 },
    ],
  },
  {
    name: 'Ninh Bình',
    cities: [
      { name: 'TP. Ninh Bình', longitude: 105.97 },
      { name: 'Tam Điệp', longitude: 105.92 },
    ],
  },
];

/** UTC+7 → kinh tuyến chuẩn 105° */
export const VN_UTC_OFFSET_MINUTES = 420;
export const VN_STANDARD_MERIDIAN = 105;
