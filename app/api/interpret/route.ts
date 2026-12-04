import { BRANCHES, STEMS } from '@/lib/ziwei/constants';
import type { Palace, ZiweiChart } from '@/lib/ziwei/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Provider {
  baseUrl: string;
  apiKey: string | undefined;
  model: string;
}

const MAX_MESSAGES = 30;
const MAX_CONTENT_CHARS = 6000;

function getProvider(): Provider {
  if ((process.env.AI_PROVIDER ?? 'deepseek') === 'mimo') {
    return {
      baseUrl: process.env.MIMO_BASE_URL ?? '',
      apiKey: process.env.MIMO_API_KEY,
      model: process.env.MIMO_MODEL ?? '',
    };
  }
  return {
    baseUrl: process.env.DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY,
    model: process.env.DEEPSEEK_MODEL ?? 'deepseek-chat',
  };
}

function describePalace(p: Palace): string {
  const stars = p.stars
    .map(s => `${s.name}${s.brightnessRaw ? `[${s.brightnessRaw}]` : ''}${s.siHua ? `化${s.siHua}` : ''}`)
    .join('、');
  const tags = [
    p.isMingGong ? '命宫' : '',
    p.isShenGong ? '身宫' : '',
    p.isCurrentDaXian ? '当前大限' : '',
  ].filter(Boolean).join('/');
  const empty = p.isEmpty
    ? `（空宫，借对宫${p.borrowedFromName ?? ''}：${(p.borrowedStars ?? []).join('、') || '无'}）`
    : '';
  const self = p.selfSihua?.length
    ? ` 宫干自化：${p.selfSihua.map(m => `${m.starName}化${m.siHua}`).join('、')}`
    : '';
  const age = p.daXianAge ? ` 大限${p.daXianAge[0]}-${p.daXianAge[1]}岁` : '';
  return `- ${p.name}宫 ${STEMS[p.stem]}${BRANCHES[p.branch]}${tags ? `(${tags})` : ''}${age}：${stars || '无星'}${empty}${self}`;
}

function describeChart(chart: ZiweiChart): string {
  const b = chart.birthInfo;
  const l = chart.lunarInfo;
  const lines = [
    `性别：${b.gender === 'male' ? '男' : '女'}`,
    `公历排盘日：${b.year}-${b.month}-${b.day}，时辰：${BRANCHES[b.hour]}时`,
    `农历：${l.lunarYear}年${l.isLeapMonth ? '闰' : ''}${Math.abs(l.lunarMonth)}月${l.lunarDay}日，年柱${STEMS[l.yearStem]}${BRANCHES[l.yearBranch]}`,
    `五行局：${chart.wuxingJuName}，命宫${BRANCHES[chart.mingGongBranch]}，身宫${BRANCHES[chart.shenGongBranch]}，当前虚岁约${chart.currentAge}`,
    '十二宫：',
    ...chart.palaces.map(describePalace),
    '大限：',
    ...chart.daXians.map(d => {
      const sh = d.siHua;
      const sihua = sh ? ` 四化 禄${sh.lu} 权${sh.quan} 科${sh.ke} 忌${sh.ji}` : '';
      return `- ${d.startAge}-${d.endAge}岁 ${d.palaceName}宫${sihua}`;
    }),
  ];
  return lines.join('\n');
}

const SYSTEM_PROMPT = `Bạn là thầy luận Tử Vi Đẩu Số theo hệ thống Nghê Hải Hạ (倪海厦): coi trọng Tứ Hóa, phi hóa, tam phương tứ chính, cung can tự hóa.
Quy tắc:
- Trả lời bằng tiếng Việt, dùng thuật ngữ Hán-Việt quen thuộc (Mệnh, Quan Lộc, Hóa Lộc, Hóa Kỵ...), có thể kèm chữ Hán trong ngoặc khi cần.
- Chỉ dựa trên lá số được cung cấp bên dưới; không bịa sao hay cung không có trong lá số.
- Phân tích có cấu trúc, cụ thể, đưa lời khuyên thực tế; nêu cả điểm thuận lợi và rủi ro, không phán đoán tuyệt đối về sinh tử, bệnh tật; với vấn đề sức khỏe/pháp lý/tài chính nên khuyên hỏi chuyên gia.
- Nếu người dùng yêu cầu một cấu trúc/đề mục cụ thể thì làm đúng theo đó.`;

function sanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const out: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_MESSAGES)) {
    if (!m || typeof m !== 'object') return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') return null;
    out.push({ role, content: content.slice(0, MAX_CONTENT_CHARS) });
  }
  return out[out.length - 1].role === 'user' ? out : null;
}

function isChart(v: unknown): v is ZiweiChart {
  const c = v as ZiweiChart | null;
  return !!c && typeof c === 'object' && Array.isArray(c.palaces) && c.palaces.length === 12
    && !!c.birthInfo && !!c.lunarInfo && Array.isArray(c.daXians);
}

const sse = (obj: unknown) => `data: ${JSON.stringify(obj)}\n\n`;

export async function POST(req: Request) {
  let body: { chart?: unknown; messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'invalid-json' }, { status: 400 });
  }
  if (!isChart(body.chart)) return Response.json({ error: 'invalid-chart' }, { status: 400 });
  const messages = sanitizeMessages(body.messages);
  if (!messages) return Response.json({ error: 'invalid-messages' }, { status: 400 });

  const provider = getProvider();
  if (!provider.apiKey || !provider.baseUrl || !provider.model) {
    return Response.json({ error: 'ai-not-configured' }, { status: 503 });
  }

  const upstream = await fetch(`${provider.baseUrl.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${provider.apiKey}` },
    body: JSON.stringify({
      model: provider.model,
      stream: true,
      temperature: 0.7,
      messages: [
        { role: 'system', content: `${SYSTEM_PROMPT}\n\n【Lá số】\n${describeChart(body.chart)}` },
        ...messages,
      ],
    }),
    signal: req.signal,
  }).catch(() => null);

  if (!upstream || !upstream.ok || !upstream.body) {
    return Response.json({ error: 'upstream-failed', status: upstream?.status ?? 0 }, { status: 502 });
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  // Chuyển SSE kiểu OpenAI (choices[0].delta.content) sang định dạng client: {delta:{text}}.
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = '';
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';
          for (const line of lines) {
            if (!line.startsWith('data:')) continue;
            const data = line.slice(5).trim();
            if (!data || data === '[DONE]') continue;
            try {
              const text = JSON.parse(data).choices?.[0]?.delta?.content;
              if (text) controller.enqueue(encoder.encode(sse({ delta: { text } })));
            } catch { /* bỏ qua dòng lỗi */ }
          }
        }
      } catch { /* client ngắt kết nối */ }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
    },
  });
}
