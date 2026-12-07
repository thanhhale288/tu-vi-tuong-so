/** Tên sao Hán → Việt (lớp hiển thị). Khoá giữ nguyên chữ Hán từ engine. */

import { BRANCH_VI, STEM_VI, palaceLabel, palaceShort, SIHUA_VI, SIHUA_FULL_VI } from './vi';

export const STAR_VI: Record<string, string> = {
  // 14 chính tinh
  紫微: 'Tử Vi',
  天机: 'Thiên Cơ',
  太阳: 'Thái Dương',
  武曲: 'Vũ Khúc',
  天同: 'Thiên Đồng',
  廉贞: 'Liêm Trinh',
  天府: 'Thiên Phủ',
  太阴: 'Thái Âm',
  贪狼: 'Tham Lang',
  巨门: 'Cự Môn',
  天相: 'Thiên Tướng',
  天梁: 'Thiên Lương',
  七杀: 'Thất Sát',
  破军: 'Phá Quân',
  // Lục cát
  文昌: 'Văn Xương',
  文曲: 'Văn Khúc',
  左辅: 'Tả Phụ',
  右弼: 'Hữu Bật',
  天魁: 'Thiên Khôi',
  天钺: 'Thiên Việt',
  // Lộc Mã + lục sát
  禄存: 'Lộc Tồn',
  天马: 'Thiên Mã',
  火星: 'Hỏa Tinh',
  铃星: 'Linh Tinh',
  擎羊: 'Kình Dương',
  陀罗: 'Đà La',
  地空: 'Địa Không',
  地劫: 'Địa Kiếp',
  // Tạp diệu thường gặp
  天刑: 'Thiên Hình',
  天姚: 'Thiên Diêu',
  红鸾: 'Hồng Loan',
  天喜: 'Thiên Hỷ',
  孤辰: 'Cô Thần',
  寡宿: 'Quả Tú',
  华盖: 'Hoa Cái',
  天哭: 'Thiên Khốc',
  天虚: 'Thiên Hư',
  龙池: 'Long Trì',
  凤阁: 'Phượng Các',
  解神: 'Giải Thần',
  天德: 'Thiên Đức',
  月德: 'Nguyệt Đức',
  天才: 'Thiên Tài',
  天寿: 'Thiên Thọ',
  天贵: 'Thiên Quý',
  天福: 'Thiên Phúc',
  天官: 'Thiên Quan',
  天巫: 'Thiên Vu',
  三台: 'Tam Thai',
  八座: 'Bát Tọa',
  恩光: 'Ân Quang',
  天空: 'Thiên Không',
  截空: 'Tiết Không',
  截路: 'Tiết Lộ',
  旬空: 'Tuần Không',
  大耗: 'Đại Hao',
  破碎: 'Phá Toái',
  蜚廉: 'Phi Liêm',
  飞廉: 'Phi Liêm',
  咸池: 'Hàm Trì',
  阴煞: 'Âm Sát',
  龙德: 'Long Đức',
  年解: 'Niên Giải',
  天使: 'Thiên Sứ',
  天伤: 'Thiên Thương',
  天月: 'Thiên Nguyệt',
  天厨: 'Thiên Trù',
  台辅: 'Đài Phụ',
  封诰: 'Phong Cáo',
  副旬: 'Phó Tuần',
  副截: 'Phó Tiết',
  // 12 thần (Bác Sĩ / Tướng Tiền / Tuế Tiền) — khoá Hán giữ nguyên
  博士: 'Bác Sĩ',
  力士: 'Lực Sĩ',
  青龙: 'Thanh Long',
  小耗: 'Tiểu Hao',
  将军: 'Tướng Quân',
  奏书: 'Tấu Thư',
  喜神: 'Hỷ Thần',
  病符: 'Bệnh Phù',
  伏兵: 'Phục Binh',
  官府: 'Quan Phủ',
  官符: 'Quan Phù',
  死亡: 'Tử Vong',
  岁建: 'Tuế Kiến',
  晦气: 'Hối Khí',
  丧门: 'Tang Môn',
  贯索: 'Quán Sách',
  岁破: 'Tuế Phá',
  白虎: 'Bạch Hổ',
  吊客: 'Điếu Khách',
  将星: 'Tướng Tinh',
  攀鞍: 'Phan An',
  岁驿: 'Tuế Dịch',
  息神: 'Tức Thần',
  劫煞: 'Kiếp Sát',
  灾煞: 'Tai Sát',
  天煞: 'Thiên Sát',
  指背: 'Chỉ Bối',
  月煞: 'Nguyệt Sát',
  亡神: 'Vong Thần',
};

/** Bắc Đẩu thất tinh (ScrollIntro trang trí) */
export const BEIDOU_VI: Record<string, string> = {
  天枢: 'Thiên Xu',
  天璇: 'Thiên Toàn',
  天玑: 'Thiên Cơ',
  天权: 'Thiên Quyền',
  玉衡: 'Ngọc Hành',
  开阳: 'Khai Dương',
  摇光: 'Dao Quang',
};

export function starLabel(name: string, withHan = true): string {
  const vi = STAR_VI[name];
  if (!vi) return name;
  return withHan ? `${vi} (${name})` : vi;
}

export function starShort(name: string): string {
  return STAR_VI[name] ?? name;
}

export function branchLabel(idx: number, withHan = true): string {
  const vi = BRANCH_VI[idx];
  const han = '子丑寅卯辰巳午未申酉戌亥'[idx];
  if (!vi || !han) return String(idx);
  return withHan ? `${vi} (${han})` : vi;
}

export function branchShort(idx: number): string {
  return BRANCH_VI[idx] ?? String(idx);
}

export function stemLabel(idx: number, withHan = true): string {
  const vi = STEM_VI[idx];
  const han = '甲乙丙丁戊己庚辛壬癸'[idx];
  if (!vi || !han) return String(idx);
  return withHan ? `${vi} (${han})` : vi;
}

/** Chèn khoảng trắng an toàn quanh bản Việt khi thay Hán (tránh dính chữ). */
function joinVi(out: string, han: string, vi: string): string {
  if (!han || !out.includes(han)) return out;
  return out.split(han).join(` ${vi} `);
}

/** Thay tên sao / cung / tứ hóa trong chuỗi mô tả (fallback khi chưa có bản dịch đầy đủ). */
export function localizeZiweiText(text: string): string {
  if (!text) return text;
  let out = text.replace(/、/g, ', ');

  // Cụm dài trước
  const phrases: [string, string][] = [
    ['紫微斗数全书', 'Tử Vi Đẩu Số Toàn Thư'],
    ['紫微斗数全集', 'Tử Vi Đẩu Số Toàn Tập'],
    ['紫微斗数骨髓赋', 'Tử Vi Đẩu Số Tủy Cốt Phú'],
    ['骨髓赋', 'Tủy Cốt Phú'],
    ['定贫贱局', 'Định bần tiện cục'],
    ['定贵局', 'Định quý cục'],
    ['定富局', 'Định phú cục'],
    ['定杂局', 'Định tạp cục'],
    ['中性偏吉', 'trung tính thiên cát'],
    ['前后两宫', 'hai cung trước sau'],
    ['三方四正', 'tam phương tứ chính'],
    ['三星齐入', 'tam tinh hội nhập'],
    ['三星会照', 'tam tinh hội chiếu'],
    ['四星齐入', 'tứ tinh hội nhập'],
    ['同会命宫', 'đồng hội Mệnh cung'],
    ['分居命宫', 'phân cư Mệnh cung'],
    ['会照命宫', 'hội chiếu Mệnh cung'],
    ['坐命三方', 'tọa Mệnh tam phương'],
    ['齐会命宫', 'đồng hội Mệnh cung'],
    ['见前批注', 'xem chú trước'],
    ['变动中得贵人', 'biến động gặp quý nhân'],
    ['孤君无臣', 'cô quân vô thần'],
    ['财来财去', 'tài đến tài đi'],
    ['才华横溢', 'tài hoa trác việt'],
    ['口才文笔俱佳', 'khẩu tài văn bút đều tốt'],
    ['名声大显', 'danh tiếng rạng rỡ'],
    ['人际关系易有波折', 'nhân tế dễ sóng gió'],
    ['宜守不宜动', 'nên thủ không nên động'],
    ['被人看重的特质', 'phẩm chất được coi trọng'],
    ['以名取利', 'lấy danh cầu lợi'],
    ['吉星', 'cát tinh'],
    ['凶星', 'hung tinh'],
    ['化禄', 'Hóa Lộc'],
    ['化权', 'Hóa Quyền'],
    ['化科', 'Hóa Khoa'],
    ['化忌', 'Hóa Kỵ'],
    ['同宫', 'đồng cung'],
    ['同会', 'đồng hội'],
    ['同坐', 'đồng tọa'],
    ['同入', 'đồng nhập'],
    ['会照', 'hội chiếu'],
    ['夹命', 'giáp Mệnh'],
    ['入命', 'nhập Mệnh'],
    ['守命', 'thủ Mệnh'],
    ['独坐', 'độc tọa'],
    ['分居', 'phân cư'],
    ['破格', 'phá cách'],
    ['庙旺', 'miếu vượng'],
    ['落陷', 'lạc hãm'],
    ['空亡', 'không vong'],
    ['空劫', 'không kiếp'],
    ['古书云', 'cổ thư nói'],
    ['倪师', 'Nghê sư'],
    ['男命', 'nam mệnh'],
    ['女命', 'nữ mệnh'],
    ['对宫拱照', 'đối cung củng chiếu'],
    ['对宫', 'đối cung'],
    ['迁移宫', 'Thiên di cung'],
    ['迁宫', 'Thiên di cung'],
    ['身宫', 'Thân cung'],
    ['坐命', 'tọa Mệnh'],
    ['守身', 'thủ Thân'],
    ['加持', 'gia trì'],
    ['减力', 'giảm lực'],
    ['偏西', 'lệch tây'],
    ['暗曜更显', 'ám diệu càng lộ'],
    ['煞星同坐', 'sát tinh đồng tọa'],
    ['煞星过多', 'sát tinh quá nhiều'],
    ['无天府', 'không có Thiên Phủ'],
    ['不在命宫', 'không tại Mệnh cung'],
    ['爵禄荣昌', 'tước lộc vinh xương'],
    ['朝斗', 'triều đẩu'],
    ['迭相坐拱', 'chồng ngồi chồng củng'],
    ['反背又逢巨暗', 'phản bối lại gặp Cự ám'],
    ['日月来夹', 'Nhật Nguyệt đến giáp'],
    ['武守命', 'Vũ thủ Mệnh'],
    ['亦然', 'cũng vậy'],
    ['是也', ''],
    ['谓', ''],
    ['卷一', 'quyển I'],
    ['四化论', 'Tứ hóa luận'],
    ['文星论', 'Văn tinh luận'],
    ['辅弼论', 'Phụ Bật luận'],
    ['魁钺论', 'Khôi Việt luận'],
    ['杀破狼', 'Sát Phá Lang'],
    ['天马星', 'Thiên Mã tinh'],
    ['禄存星', 'Lộc Tồn tinh'],
  ];
  for (const [han, vi] of phrases) {
    out = joinVi(out, han, vi);
  }

  // Cung (dài trước)
  const palaces: [string, string][] = [
    ['命宫', 'Mệnh cung'],
    ['兄弟宫', 'Huynh đệ cung'],
    ['夫妻宫', 'Phu thê cung'],
    ['子女宫', 'Tử nữ cung'],
    ['财帛宫', 'Tài bạch cung'],
    ['疾厄宫', 'Tật ách cung'],
    ['迁移宫', 'Thiên di cung'],
    ['交友宫', 'Giao hữu cung'],
    ['仆役宫', 'Giao hữu cung'],
    ['官禄宫', 'Quan lộc cung'],
    ['田宅宫', 'Điền trạch cung'],
    ['福德宫', 'Phúc đức cung'],
    ['父母宫', 'Phụ mẫu cung'],
    ['身宫', 'Thân cung'],
  ];
  for (const [han, vi] of palaces) {
    out = joinVi(out, han, vi);
  }

  // Sao dài trước
  const stars = Object.keys(STAR_VI).sort((a, b) => b.length - a.length);
  for (const han of stars) {
    out = joinVi(out, han, STAR_VI[han]);
  }

  // Ngũ hành đơn (sau cụm dài)
  for (const [han, vi] of [['土', 'Thổ'], ['木', 'Mộc'], ['火', 'Hỏa'], ['金', 'Kim'], ['水', 'Thủy']] as [string, string][]) {
    out = joinVi(out, han, vi);
  }

  // Địa chi + cung
  const branches = '子丑寅卯辰巳午未申酉戌亥';
  for (let i = 0; i < 12; i++) {
    out = joinVi(out, `${branches[i]}宫`, `${BRANCH_VI[i]} cung`);
  }

  // Dọn khoảng trắng / dấu câu
  out = out
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([,.;:!?·》」』）)])/g, '$1')
    .replace(/([《「『（(])\s+/g, '$1')
    .replace(/\s+·\s+/g, ' · ')
    .replace(/^\s+|\s+$/g, '');
  return out;
}

export { palaceLabel, palaceShort, SIHUA_VI, SIHUA_FULL_VI };

/** palaceName từ knowledge / engine có thể thiếu chữ 宫 */
export function palaceDisplay(name: string, withHan = true): string {
  return palaceLabel(name, withHan);
}
