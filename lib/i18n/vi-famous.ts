/** Overlay hiển thị cho FamousPerson (không sửa lib/ziwei/famous.ts). */

export const FAMOUS_CATEGORY_VI: Record<string, string> = {
  商业: 'Thương mại',
  文艺: 'Văn nghệ',
  科技: 'Khoa học kỹ thuật',
  体育: 'Thể thao',
  历史: 'Lịch sử',
};

/** Tên Hán Việt / quen dùng + mô tả ngắn tiếng Việt theo id. */
export const FAMOUS_VI: Record<
  string,
  { name: string; description: string; notable: string }
> = {
  'ma-yun': {
    name: 'Mã Vân',
    description: 'Nhà sáng lập Alibaba',
    notable:
      'Lá số cho thấy lực phá cách dựng lại rất mạnh; Quan lộc cung và đế chế thương mại internet tương ứng rõ.',
  },
  'li-jiacheng': {
    name: 'Lý Gia Thành',
    description: 'Doanh nhân Hồng Kông, «Siêu nhân Châu Á»',
    notable:
      'Tài bạch / Điền trạch vững, khí thủ thành và mở rộng địa sản nổi bật — mẫu hình tích lũy dài hạn.',
  },
  'ren-zhengfei': {
    name: 'Nhậm Chính Phi',
    description: 'Nhà sáng lập Huawei',
    notable:
      'Mệnh cách thiên khai phá kỹ thuật và tổ chức lớn; Quan lộc có khí tướng tinh quyết đoán.',
  },
  'zhang-ailing': {
    name: 'Trương Ái Linh',
    description: 'Nữ văn sĩ nổi tiếng thế kỷ 20',
    notable:
      'Văn xương khí nặng, tình cảm và văn nghiệp đan xen — lá số thiên nghệ thuật và nội tâm.',
  },
  'jay-chou': {
    name: 'Châu Kiệt Luân',
    description: 'Nhạc sĩ / ca sĩ Đài Loan',
    notable:
      'Tham Lang / văn khúc khí rõ — tài nghệ và thương hiệu cá nhân là trục chính của mệnh.',
  },
  'wang-fei': {
    name: 'Vương Phi',
    description: 'Ca sĩ / diễn viên',
    notable:
      'Đào hoa và nghệ thuật đồng hành; Thiên di / Phu thê nhiều biến chiếu — đời công chúng cao.',
  },
  'lin-zhiling': {
    name: 'Lâm Chí Linh',
    description: 'Người mẫu / MC Đài Loan',
    notable:
      'Ngoại hình và truyền thông là thế mạnh; sao đào hoa / quý nhân hội chiếu rõ trên đĩa.',
  },
  'steve-jobs': {
    name: 'Steve Jobs (Kiều Bố Tư)',
    description: 'Đồng sáng lập Apple',
    notable:
      'Phá Quân / khai phá đổi mới nổi bật — phá cũ dựng mới khớp với sự nghiệp công nghệ.',
  },
  'elon-musk': {
    name: 'Elon Musk (Mã Tư Khắc)',
    description: 'Doanh nhân công nghệ (Tesla, SpaceX)',
    notable:
      'Sát Phá Lang khí mạnh — đa lĩnh vực, biến động lớn, thiên mệnh xông pha kỹ thuật cao.',
  },
  'yao-ming': {
    name: 'Diệu Minh',
    description: 'Cựu ngôi sao bóng rổ NBA',
    notable:
      'Thân cung / Quan lộc mang khí tướng tinh — sự nghiệp thể thao đỉnh cao rồi chuyển quản trị.',
  },
  'li-na': {
    name: 'Lý Na',
    description: 'Tay vợt, Grand Slam quán quân',
    notable:
      'Mệnh cách quả quyết cạnh tranh; đại hạn then chốt khớp cột mốc sự nghiệp quốc tế.',
  },
};

export function famousCategoryLabel(cat: string): string {
  return FAMOUS_CATEGORY_VI[cat] ?? cat;
}

export function famousDisplay(person: {
  id: string;
  name: string;
  description: string;
  notable: string;
  nameEn?: string;
  descriptionEn?: string;
  notableEn?: string;
}) {
  const vi = FAMOUS_VI[person.id];
  return {
    name: vi?.name ?? person.nameEn ?? person.name,
    description: vi?.description ?? person.descriptionEn ?? person.description,
    notable: vi?.notable ?? person.notableEn ?? person.notable,
  };
}
