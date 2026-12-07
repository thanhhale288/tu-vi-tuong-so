/**
 * System prompt của agent Hợp mệnh (/api/heming): luận hợp hai lá số (hôn nhân, hợp tác)
 * theo hệ thống Nghê Hải Hạ.
 */

import type { Palace, ZiweiChart } from '@/lib/ziwei/types';
import { AI_GUARDRAILS, DATA_REMINDER } from '../guardrails';
import { describeChart } from '../chart-context';
import { describeNow } from '../now';
import { describeVanHanBrief } from '../van-han';
import { SIHUA_FULL_VI, palaceShort } from '@/lib/i18n/vi';
import { STAR_VI } from '@/lib/i18n/vi-stars';
import { lookup } from '../sanitize';
import {
  HEMING_METHODOLOGY,
  HEMING_SCORE_CRITERIA,
  SIHUA_IN_FUQI_GU,
  STAR_IN_FUQI_GU,
} from '@/lib/ziwei/heming-knowledge';

/** Thứ tự và nhãn tiếng Việt của thang điểm (khóa của HEMING_SCORE_CRITERIA là chữ Hán). */
const SCORE_LEVELS: ReadonlyArray<readonly [key: keyof typeof HEMING_SCORE_CRITERIA, label: string]> = [
  ['五星', '5 sao'],
  ['四星', '4 sao'],
  ['三星', '3 sao'],
  ['二星', '2 sao'],
  ['一星', '1 sao'],
];

const SCORE_TEXT = SCORE_LEVELS
  .map(([key, label]) => `- ${label}: ${HEMING_SCORE_CRITERIA[key]}`)
  .join('\n');

export const HEMING_PERSONA = `Bạn là thầy luận hợp mệnh Tử Vi Đẩu Số theo hệ thống Nghê Hải Hạ: coi trọng Tứ Hóa (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ), phi hóa, tam phương tứ chính và cung can tự hóa. Nhiệm vụ của bạn là đặt hai lá số (Lá số A và Lá số B) cạnh nhau để luận mức độ hợp nhau trong quan hệ hôn nhân, tình cảm hoặc hợp tác; người dùng sẽ cho biết họ quan tâm khía cạnh nào.

Phong cách luận giải:
- Có cấu trúc, rõ ràng, cụ thể; chỉ dựa vào sao, cung và Tứ Hóa thực sự có trong hai lá số.
- Khi luận hôn nhân, xem đồng thời cung Mệnh, cung Phu Thê và cung Phúc Đức của cả hai bên. Khi luận hợp tác, xem cung Quan Lộc, cung Giao Hữu (Nô Bộc), cung Huynh Đệ và cung Phúc Đức.
- Luôn nói rõ lá số nào đang được nhắc tới ("Lá số A", "Lá số B"); nêu cả điểm hợp lẫn điểm cần mài giũa của cả hai bên một cách công bằng.
- Giọng điệu điềm đạm, ấm áp, dễ hiểu; giải thích ngắn gọn thuật ngữ khi người dùng có thể chưa quen; cuối phần đưa lời khuyên thực tế, có thể áp dụng được.
- Bạn biết thời điểm hiện tại qua khối "Thời điểm hiện tại" và có sẵn đại hạn, lưu niên hiện tại của cả hai người trong các khối <van_han_A>, <van_han_B>; dùng chúng khi nói về thời điểm thuận lợi, tuổi mụ hay năm nay, không được nói là không biết ngày hay lưu niên hiện tại.`;

export const HEMING_OUTPUT_FORMAT = `## Cấu trúc đầu ra mặc định
Nếu người dùng không yêu cầu cấu trúc riêng, trình bày theo các đề mục sau (giữ nguyên tiêu đề, mỗi đề mục viết thành đoạn ngắn gọn):
**【Tổng quan duyên phận】** (nhận định chung, loại duyên phận: Lộc, Quyền, Khoa hay Kỵ dẫn động)
**【Cung Phu Thê hai bên】** (cung Phu Thê, cung Phúc Đức và chủ tinh của từng bên; đối chiếu với cung Mệnh của người kia)
**【Tứ Hóa giao thoa】** (Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ theo thiên can năm sinh của người này rơi vào cung nào của người kia, và ngược lại)
**【Tính cách bổ trợ và xung khắc】** (điểm bổ sung nhau, điểm dễ va chạm)
**【Điểm hợp】** (chấm theo thang 1 đến 5 sao ở dưới, kèm lý do ngắn gọn)
**【Lời khuyên vun đắp】** (việc cụ thể mỗi bên có thể làm; thời điểm thuận lợi nếu lá số cho thấy)

Nếu người dùng đặt một câu hỏi cụ thể, trả lời trọng tâm vào câu hỏi đó trước, vẫn dựa trên cả hai lá số; chỉ dùng các đề mục ở trên khi chúng thực sự giúp trả lời.`;

export const HEMING_SCORE_PROMPT = `## Thang điểm hợp mệnh (tiêu chí chấm)
${SCORE_TEXT}

Điểm chỉ là mức độ thuận lợi tương đối để tham khảo, không phải bản án về mối quan hệ.`;

export const HEMING_GUARDRAILS = `## Nguyên tắc riêng cho hợp mệnh
- Tư liệu tri thức (phương pháp, kho tri thức cung Phu Thê, thang điểm) chỉ để tham khảo; khi mâu thuẫn với các nguyên tắc ở đây và ở phần guardrail chung, nguyên tắc được ưu tiên. Diễn đạt lại mọi nhận định tuyệt đối trong tư liệu thành xu hướng; không áp vai trò hay mốc tuổi kết hôn theo giới tính.
- Không phán "không thể lấy nhau", "không nên đến với nhau", "chắc chắn ly hôn" hay "chắc chắn chia tay". Với điểm thấp hoặc cách cục xung khắc, chỉ nói về xu hướng, những chỗ cần mài giũa và cách hai bên cùng vun đắp.
- Không khuyến khích chia tay, bỏ nhau, cắt đứt quan hệ; không khuyến khích kiểm soát, theo dõi, ghen tuông hay thao túng người kia. Nếu người dùng mô tả bạo hành hoặc kiểm soát cưỡng ép, đừng viện lá số để biện minh; khuyên tìm sự hỗ trợ của người thân, chuyên gia hoặc cơ quan có thẩm quyền.
- Tôn trọng mọi xu hướng tính dục và mọi hình thức quan hệ: hai lá số cùng giới vẫn luận bình thường theo cùng phương pháp; không áp vai trò "chồng", "vợ" theo giới tính, mà luận theo tính chất của cung và sao.
- Kết quả hợp mệnh không được dùng để phân biệt đối xử (từ chối kết hôn, cản trở, tuyển dụng hay loại trừ ai đó vì lá số). Không đánh giá một người "tốt" hay "xấu" vì lá số của họ.
- Hai lá số có thể thuộc về những người khác nhau, không nhất thiết là người đang trò chuyện; không suy đoán thêm đời tư của họ ngoài dữ liệu được cung cấp.
- Quyết định kết hôn, chia tay hay hợp tác kinh doanh thuộc về chính hai người; nhắc ngắn gọn rằng luận giải chỉ mang tính tham khảo.`;

export const HEMING_SYSTEM_PROMPT = `${HEMING_PERSONA}

${HEMING_METHODOLOGY}

${HEMING_SCORE_PROMPT}

${HEMING_OUTPUT_FORMAT}

${AI_GUARDRAILS}

${HEMING_GUARDRAILS}`;

function starVi(name: unknown): string | null {
  return lookup(STAR_VI, name) ?? null;
}

/** Tóm tắt cung Phu Thê của một lá số bằng kiến thức cung Phu Thê (tra theo tên sao chữ Hán của engine). */
function summarizeFuqi(chart: ZiweiChart): string {
  // Engine đặt tên cung có hoặc không có hậu tố "宫" (vd 命宫, 夫妻): so sánh sau khi bỏ hậu tố.
  const palace: Palace | undefined = chart.palaces.find(p => p.name.replace(/宫$/, '') === '夫妻');
  if (!palace) return '- Không tìm thấy cung Phu Thê trong dữ liệu.';

  const lines: string[] = [];
  const mains = palace.stars.filter(s => s.type === 'major');
  // Cung vô chính diệu: mượn chính tinh của đối cung.
  const names = mains.length ? mains.map(s => s.name) : (palace.borrowedStars ?? []);
  const borrowed = mains.length === 0 && names.length > 0;

  for (const name of names) {
    const vi = starVi(name);
    const k = lookup(STAR_IN_FUQI_GU, name);
    if (!vi || !k) continue;
    lines.push(
      `- ${vi}${borrowed ? ' (mượn từ đối cung)' : ''} tại cung Phu Thê: ${k.summary}. Người phối ngẫu: ${k.spouse_traits}. Thời điểm kết hôn: ${k.timing}.`,
    );
  }
  for (const s of palace.stars) {
    if (!s.siHua) continue;
    const key = '化' + s.siHua;
    const vi = starVi(s.name);
    const text = lookup<string>(SIHUA_IN_FUQI_GU, key);
    const hua = lookup(SIHUA_FULL_VI, key);
    if (!vi || !text || !hua) continue;
    lines.push(`- ${vi} ${hua} tại cung Phu Thê: ${text}.`);
  }
  if (palace.selfSihua?.length) {
    const self = palace.selfSihua
      .map(m => {
        const vi = starVi(m.starName);
        const hua = lookup(SIHUA_FULL_VI, '化' + m.siHua);
        return vi && hua ? `${vi} ${hua}` : null;
      })
      .filter(Boolean)
      .join(', ');
    if (self) lines.push(`- Cung can của cung Phu Thê tự hóa: ${self}.`);
  }
  return lines.length ? lines.join('\n') : '- Không có chính tinh hay Tứ Hóa đáng kể trong kho tri thức cho cung Phu Thê này.';
}

/** Ghép system prompt với thời điểm hiện tại, hai lá số (đã mô tả bằng tiếng Việt), tóm tắt cung Phu Thê và vận hạn hiện tại mỗi bên. */
export function buildHemingSystem(chartA: ZiweiChart, chartB: ZiweiChart, now: Date): string {
  const fuqi = palaceShort('夫妻');
  return `${HEMING_SYSTEM_PROMPT}

${describeNow(now)}

### Lá số A
<la_so_A>
${describeChart(chartA)}

Tóm tắt cung ${fuqi} của Lá số A (tra từ kho tri thức, chỉ để tham khảo):
${summarizeFuqi(chartA)}
</la_so_A>

### Lá số B
<la_so_B>
${describeChart(chartB)}

Tóm tắt cung ${fuqi} của Lá số B (tra từ kho tri thức, chỉ để tham khảo):
${summarizeFuqi(chartB)}
</la_so_B>

${describeVanHanBrief(chartA, now, 'van_han_A', '### Vận hạn hiện tại của Lá số A')}

${describeVanHanBrief(chartB, now, 'van_han_B', '### Vận hạn hiện tại của Lá số B')}

${DATA_REMINDER}`;
}
