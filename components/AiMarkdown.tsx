import type { ReactNode } from 'react';
import { glossHanTerms } from '@/lib/i18n/vi';

/**
 * Bộ render markdown nhẹ cho câu trả lời AI (dùng chung cho InsightPanel, ChatPanel, trang Hợp bàn):
 * tiêu đề **【...】** / #, danh sách, in đậm, bảng (cuộn ngang trong khung), đoạn văn.
 * Kiểu dáng nằm ở khối "AI panels (ui_ai)" trong app/globals.css (lớp .ai-md*).
 */

const TABLE_ROW = /^\s*\|.*\|\s*$/;
const TABLE_SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
const SECTION_BRACKET = /^\s*\*\*【(.+?)】\*\*\s*[：:]?\s*$/;
const SECTION_HASH = /^\s*#{1,4}\s+(.+?)\s*$/;
const LIST_ITEM = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/;

function inline(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/).map((part, j) =>
    j % 2 === 0 ? part : <strong key={j}>{part}</strong>,
  );
}

function splitRow(line: string): string[] {
  return line.trim().replace(/^\||\|$/g, '').split('|').map(cell => cell.trim());
}

export default function AiMarkdown({ text, streaming }: { text: string; streaming?: boolean }) {
  const lines = glossHanTerms(text).split('\n');
  const blocks: ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (TABLE_ROW.test(line)) {
      const rows: string[] = [];
      while (i < lines.length && TABLE_ROW.test(lines[i])) rows.push(lines[i++]);
      i--;
      const hasHeader = rows.length > 1 && TABLE_SEP.test(rows[1]);
      const head = hasHeader ? splitRow(rows[0]) : null;
      const body = rows.slice(hasHeader ? 2 : 0).filter(r => !TABLE_SEP.test(r)).map(splitRow);
      blocks.push(
        <div key={i} className="ai-md-table-wrap" tabIndex={0} role="region" aria-label="Bảng">
          <table>
            {head && (
              <thead>
                <tr>{head.map((c, k) => <th key={k}>{inline(c)}</th>)}</tr>
              </thead>
            )}
            <tbody>
              {body.map((r, k) => (
                <tr key={k}>{r.map((c, m) => <td key={m}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const bracket = line.match(SECTION_BRACKET);
    const hash = bracket ? null : line.match(SECTION_HASH);
    if (bracket || hash) {
      blocks.push(
        <h4 key={i} className="ai-md-title">
          {bracket ? (<><span className="ai-md-br">【</span>{bracket[1]}<span className="ai-md-br">】</span></>) : inline(hash![1])}
        </h4>,
      );
      continue;
    }

    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      blocks.push(<hr key={i} className="ai-md-hr" />);
      continue;
    }

    const li = line.match(LIST_ITEM);
    if (li) {
      const marker = /\d/.test(li[2]) ? li[2] : '•';
      blocks.push(
        <div key={i} className="ai-md-li">
          <span aria-hidden="true">{marker}</span>
          <span>{inline(li[3])}</span>
        </div>,
      );
      continue;
    }

    if (line.trim() === '') {
      blocks.push(<div key={i} className="ai-md-gap" aria-hidden="true" />);
      continue;
    }

    blocks.push(<div key={i}>{inline(line)}</div>);
  }

  return (
    <div className="ai-md">
      {blocks}
      {streaming && <span className="ai-caret" aria-hidden="true" />}
    </div>
  );
}
