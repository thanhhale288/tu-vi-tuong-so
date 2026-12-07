/**
 * Regression for #90. Diagnosis and responsive-height proposal: @maryjeck.
 * Exercise the real generated-chart page and components without the private AI API.
 * SSR/CSS checks do not replace the multi-viewport browser scroll regression.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import ChartBoard from '../../components/ChartBoard';
import InsightPanel from '../../components/InsightPanel';
import TimeNav, { toFocusPayload } from '../../components/TimeNav';
import { generateChart } from '../../lib/ziwei/algorithm';

Object.assign(globalThis, { React });
const require = createRequire(import.meta.url);
const chart = generateChart({ year: 1990, month: 6, day: 15, hour: 4, gender: 'male' });
const source = readFileSync(new URL('../../app/chart/page.tsx', import.meta.url), 'utf8');
const output = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const exports: { default?: () => React.ReactElement } = {};
let stateIndex = 0;
const state = [chart, null];
const stubRequire = (name: string) => {
  if (name === 'react') return { ...React, useState: (initial: unknown) => {
    const i = stateIndex++;
    return [i < state.length ? state[i] : typeof initial === 'function' ? initial() : initial, () => {}];
  } };
  if (name === '@/components/ChartBoard') return { default: ChartBoard };
  if (name === '@/components/InsightPanel') return { default: InsightPanel };
  if (name === '@/components/TimeNav') return { default: TimeNav };
  if (name === '@/components/BirthForm') return { default: () => null };
  if (name === '@/lib/ziwei/algorithm') return { generateChart };
  return require(name);
};
new Function('require', 'exports', output)(stubRequire, exports);
assert.ok(exports.default);
const html = renderToStaticMarkup(exports.default());
assert.equal((html.match(/>Bản mệnh<\/button>/g) ?? []).length, 1,
  'generated chart must expose exactly one natal/time navigation, owned by ChartBoard');
const panelClass = html.match(/class="([^"]*card-glass[^"]*)"/g)?.find(x => x.includes('flex-col')) ?? '';
assert.ok(panelClass.includes('h-[min(52rem,calc(100dvh-6rem))]'), 'panel must have a viewport-bounded height');
assert.ok(panelClass.includes('min-h-0') && panelClass.includes('min-w-0'));
assert.match(html, /class="[^"]*overflow-y-auto[^"]*overscroll-contain[^"]*min-h-0/,
  'history must remain the scrollable flex child');
assert.equal((html.match(/class="flex-shrink-0 /g) ?? []).length, 1,
  'topic bar must not shrink with the message history');
assert.match(html, /<form class="ai-chat-form[^"]*flex-shrink-0/,
  'input bar must not shrink with the message history');
assert.match(html, /<textarea[^>]*rows="2"[^>]*maxLength="6000"|<textarea[^>]*maxLength="6000"[^>]*rows="2"/,
  'insight input must be a multi-line textarea capped at the server limit');
// Nút vận hạn: nằm trong nhóm chủ đề, cả hàng, vùng chạm >= 40px; gửi focus (view + năm) đã chuẩn hóa.
assert.match(html, /col-span-full min-h-\[40px\][^>]*>(?:<span[^>]*>[^<]*<\/span>)?Lưu niên \d{4}<\/button>/,
  'topic group must expose a "Lưu niên {năm}" button');
const daxianHtml = renderToStaticMarkup(React.createElement(InsightPanel, { chart, focus: { view: 'daxian', year: 2030 } }));
assert.match(daxianHtml, /Đại hạn hiện tại<\/button>/, 'daxian view must label the time button "Đại hạn hiện tại"');
const liunianHtml = renderToStaticMarkup(React.createElement(InsightPanel, { chart, focus: { view: 'liunian', year: 2031 } }));
assert.match(liunianHtml, /Lưu niên 2031<\/button>/, 'time button must follow the selected year');
assert.deepEqual(toFocusPayload({ view: 'liunian', year: 2031 }), { view: 'liunian', year: 2031 });
assert.deepEqual(toFocusPayload({ view: 'mingpan', year: 1899 }), { view: 'mingpan' });
assert.deepEqual(toFocusPayload({ view: 'daxian', year: 2101 }), { view: 'daxian' });
assert.deepEqual(toFocusPayload({ view: 'daxian', year: 2030.5 }), { view: 'daxian' });
console.log('Chart demo has one real time navigation and bounded-panel/scroll-child styles');
