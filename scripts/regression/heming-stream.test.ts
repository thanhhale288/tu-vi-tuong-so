import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import * as sseClient from '../../lib/sse-client';

// Feed real byte chunks through the page's original reader callback.
const source = readFileSync(new URL('../../app/heming/page.tsx', import.meta.url), 'utf8');
const start = source.indexOf('  // Kiểm tra biểu mẫu đã điền đủ chưa');
const end = source.indexOf('  const cardStyle =', start);
assert.ok(start >= 0 && end > start);
const body = `export function makeRun(ctx) {
  const {chartA,chartB,formA,formB,generateChart,formToBirthInfo,setFormError,
    setAnalyzing,setAnalysis,setAnalysisError,setChartA,setChartB,fetch,
    setApiMissing,setInterrupted,analysisRef,assertAiResponse,readAiStream,toAiFailure,AiRequestError} = ctx;
  const useCallback = (fn) => fn;
  ${source.slice(start, end)}
  return runAnalysis;
}`;
const moduleExports: Record<string, (ctx: object) => () => Promise<void>> = {};
new Function('exports', 'setTimeout', ts.transpileModule(body, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText)(moduleExports, () => {});
const noop = () => {};
const form = { year: '1990', month: '1', day: '1', gender: 'male', clockHour: '8', clockMinute: '0' };

interface Outcome { text: string; failure: { kind: string; retryAfterSec?: number } | null; interrupted: boolean; apiMissing: boolean }
async function run(fetchImpl: () => Promise<unknown>): Promise<Outcome> {
  const out: Outcome = { text: '', failure: null, interrupted: false, apiMissing: false };
  await moduleExports.makeRun({
    chartA: {}, chartB: {}, formA: form, formB: form,
    ...sseClient,
    generateChart: async () => ({}), formToBirthInfo: () => ({}),
    setChartA: noop, setChartB: noop, setFormError: noop, setAnalyzing: noop,
    setAnalysis: (value: string) => { out.text = value; },
    setAnalysisError: (value: Outcome['failure']) => { out.failure = value; },
    setInterrupted: (value: boolean) => { out.interrupted = value; },
    setApiMissing: (value: boolean) => { out.apiMissing = value; },
    analysisRef: { current: null },
    fetch: fetchImpl,
  })();
  return out;
}
const streamResponse = (chunks: Uint8Array[]) => async () => ({ status: 200, ok: true, body: new ReadableStream({
  start(controller) { for (const chunk of chunks) controller.enqueue(chunk); controller.close(); },
}) });
async function consume(chunks: Uint8Array[]) {
  const out = await run(streamResponse(chunks));
  assert.equal(out.failure, null);
  assert.equal(out.interrupted, false);
  return out.text;
}
const jsonResponse = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  async () => new Response(JSON.stringify(body), { status, headers });

async function main() {
  const A = 'Hợp bàn tốt đẹp';
  const B = ' — Tử Vi 命盘 ✦';
  for (const ending of ['\n', '\r\n']) {
    const bytes = new TextEncoder().encode(
      `data: {"delta":{"text":"${A}"}}${ending}${ending}` +
      `data: {"delta":{"text":"${B}"}}${ending}${ending}data: [DONE]${ending}${ending}`,
    );
    assert.equal(await consume([bytes]), A + B);
    for (let cut = 1; cut < bytes.length; cut++) {
      assert.equal(await consume([bytes.slice(0, cut), bytes.slice(cut)]), A + B, `byte split ${cut}`);
    }
    assert.equal(await consume(Array.from(bytes, byte => Uint8Array.of(byte))), A + B);
  }

  // Dòng cuối không có ký tự xuống dòng vẫn phải được flush
  const noTrailingNewline = new TextEncoder().encode(`data: {"delta":{"text":"${A}"}}`);
  assert.equal(await consume([noTrailingNewline]), A);

  // Sự kiện upstream-interrupted: giữ phần đã nhận và báo gián đoạn
  const cutOff = new TextEncoder().encode(
    `data: {"delta":{"text":"${A}"}}\n\ndata: {"error":"upstream-interrupted"}\n\ndata: [DONE]\n\n`,
  );
  const interrupted = await run(streamResponse([cutOff]));
  assert.equal(interrupted.text, A);
  assert.equal(interrupted.interrupted, true);
  assert.equal(interrupted.failure, null);

  // Phân loại lỗi theo mã HTTP
  const notConfigured = await run(jsonResponse(503, { error: 'ai-not-configured' }));
  assert.equal(notConfigured.failure?.kind, 'not-configured');
  const limited = await run(jsonResponse(429, { error: 'rate-limited' }, { 'Retry-After': '125' }));
  assert.equal(limited.failure?.kind, 'rate-limited');
  assert.equal(limited.failure?.retryAfterSec, 125);
  assert.match(sseClient.aiFailureMessage(limited.failure as sseClient.AiFailure, { apiMissing: '', generic: '' }), /thử lại sau 3 phút/);
  const badChart = await run(jsonResponse(400, { error: 'invalid-chart' }));
  assert.equal(badChart.failure?.kind, 'bad-request');
  const upstream = await run(jsonResponse(502, { error: 'upstream-failed' }));
  assert.equal(upstream.failure?.kind, 'generic');
  const missing = await run(jsonResponse(404, {}));
  assert.equal(missing.failure?.kind, 'api-missing');
  assert.equal(missing.apiMissing, true);
  const network = await run(async () => { throw new TypeError('Failed to fetch'); });
  assert.equal(network.failure?.kind, 'generic');

  console.log('Heming SSE byte-fragment regressions passed');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
