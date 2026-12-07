/**
 * /library/search?q=xxx — trang kết quả tìm
 */

import Link from 'next/link';
import { searchClassics, getParagraphById } from '@/lib/classics';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { bookTitleLabel, chapterTitleLabel } from '@/lib/i18n/vi-classics';

export const metadata = {
  title: 'Tìm kiếm · Kho cổ tịch',
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim() || '';
  const hits = q ? searchClassics(q, 50) : [];

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href="/library" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.backLib}
        </Link>
        <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.02em' }}>
          {UI_T.library.searchResults}
        </div>
        <Link href="/" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.home}
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-10">
          <div style={{ fontSize: '13px', color: 'var(--tx-3)', letterSpacing: '0.05em', marginBottom: '4px' }}>
            {UI_T.library.keyword}
          </div>
          <h1 style={{ fontSize: 'clamp(22px, 5vw, 32px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.01em', lineHeight: 1.3, textWrap: 'balance', overflowWrap: 'anywhere' }}>
            «{q || UI_T.library.emptyQ}»
          </h1>
          <div style={{ fontSize: '12px', color: 'var(--tx-3)', marginTop: '8px' }}>
            Tìm thấy <strong style={{ color: 'var(--ac)' }}>{hits.length}</strong> đoạn khớp nguyên văn
          </div>
        </div>

        {hits.length === 0 ? (
          <div style={{
            background: 'var(--bg-card)',
            padding: '40px 20px',
            borderRadius: '12px',
            textAlign: 'center',
            color: 'var(--tx-2)',
            border: '1px solid rgba(184,146,42,0.15)',
          }}>
            <div style={{ fontSize: '40px', marginBottom: '12px', opacity: 0.4 }}>📜</div>
            {q ? (
              <>
                <div style={{ fontSize: '14px', marginBottom: '6px' }}>{UI_T.library.noHit}</div>
                <div style={{ fontSize: '13px', color: 'var(--tx-3)', lineHeight: 1.7 }}>
                  {UI_T.library.noHitHint}
                </div>
              </>
            ) : (
              <div style={{ fontSize: '13px' }}>{UI_T.library.enterKeyword}</div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {hits.map((hit, i) => {
              const ctx = getParagraphById(hit.paragraphId);
              const chapterIdx = ctx?.chapterIdx ?? 0;
              return (
                <Link
                  key={i}
                  href={`/library/${hit.bookSlug}/${chapterIdx}#${hit.paragraphId}`}
                  style={{
                    display: 'block',
                    background: 'var(--bg-card)',
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: '1px solid rgba(184,146,42,0.18)',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'border-color 0.15s',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px 8px',
                    flexWrap: 'wrap',
                    fontSize: '12px',
                    color: 'var(--tx-3)',
                    marginBottom: '8px',
                    letterSpacing: '0.03em',
                  }}>
                    <span style={{ color: 'var(--ac)', fontWeight: 600 }}>«{bookTitleLabel(hit.bookTitle)}»</span>
                    <span style={{ opacity: 0.5 }}>·</span>
                    <span>{chapterTitleLabel(hit.chapterTitle)}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: 'var(--tx-0)',
                      lineHeight: 1.9,
                      letterSpacing: '0.02em',
                    }}
                    dangerouslySetInnerHTML={{ __html: hit.snippet }}
                  />
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        mark { background: rgba(184,146,42,0.3); color: #8b6a14; padding: 0 2px; border-radius: 2px; font-weight: 600; }
      `}</style>
    </div>
  );
}
