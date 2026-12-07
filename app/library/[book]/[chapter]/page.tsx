/**
 * /library/[book]/[chapter] — 单章节阅读页
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_BOOKS, getChapter } from '@/lib/classics';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { bookTitleLabel, chapterTitleLabel, chapterSubtitleLabel } from '@/lib/i18n/vi-classics';

export async function generateStaticParams() {
  return ALL_BOOKS.flatMap(b =>
    b.chapters.map((_, i) => ({ book: b.slug, chapter: String(i) }))
  );
}

export async function generateMetadata({ params }: { params: Promise<{ book: string; chapter: string }> }) {
  const { book: bookSlug, chapter: chIdx } = await params;
  const result = getChapter(bookSlug, parseInt(chIdx));
  if (!result) return {};
  return {
    title: `${chapterTitleLabel(result.chapter.title, false)} · «${bookTitleLabel(result.book.title, false)}» · cổ tịch Tử Vi`,
    description: (result.chapter.subtitle ? chapterSubtitleLabel(result.chapter.subtitle) : '') || `«${bookTitleLabel(result.book.title, false)}» ${chapterTitleLabel(result.chapter.title, false)} — nguyên văn`,
  };
}

export default async function ChapterPage({ params }: { params: Promise<{ book: string; chapter: string }> }) {
  const { book: bookSlug, chapter: chIdx } = await params;
  const result = getChapter(bookSlug, parseInt(chIdx));
  if (!result) notFound();

  const { book, chapter, chapterIdx } = result;
  const prevIdx = chapterIdx - 1;
  const nextIdx = chapterIdx + 1;

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href={`/library/${book.slug}`} className="inline-flex items-center min-h-[40px]" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.tocOf(bookTitleLabel(book.title, false))}
        </Link>
        <div className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em' }}>
          {chapterTitleLabel(chapter.title)}
        </div>
        <Link href="/library" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.libNav}
        </Link>
      </div>

      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-12">
        {/* Tiêu đề */}
        <div className="text-center mb-8 sm:mb-10">
          <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em', lineHeight: 1.6, marginBottom: '8px' }}>
            «{bookTitleLabel(book.title)}»· {book.dynasty}
          </div>
          <h1 style={{ fontSize: 'clamp(24px, 5vw, 36px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.01em', lineHeight: 1.3, marginBottom: '8px', textWrap: 'balance' }}>
            {chapterTitleLabel(chapter.title)}
          </h1>
          {chapter.subtitle && (
            <div style={{ fontSize: '13px', color: 'var(--tx-2)', letterSpacing: '0.03em' }}>
              {chapterSubtitleLabel(chapter.subtitle)}
            </div>
          )}
        </div>

        {/* Đoạn văn */}
        <div className="p-4 sm:p-8" style={{ background: 'var(--bg-card)', borderRadius: '14px', border: '1px solid rgba(184,146,42,0.2)' }}>
          {chapter.paragraphs.map((p, i) => (
            <div
              key={p.id}
              id={p.id}
              style={{
                marginBottom: i === chapter.paragraphs.length - 1 ? 0 : '20px',
                paddingBottom: i === chapter.paragraphs.length - 1 ? 0 : '20px',
                borderBottom: i === chapter.paragraphs.length - 1 ? 'none' : '1px dashed rgba(184,146,42,0.15)',
                scrollMarginTop: '80px',
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '10px',
              }}>
                <span style={{
                  fontSize: '12px',
                  color: 'var(--ac)',
                  fontWeight: 600,
                  letterSpacing: '0.03em',
                  minWidth: '22px',
                }}>
                  {String(p.idx).padStart(2, '0')}
                </span>
                <p style={{
                  flex: 1,
                  minWidth: 0,
                  overflowWrap: 'anywhere',
                  fontSize: '16px',
                  color: 'var(--tx-0)',
                  lineHeight: 2,
                  letterSpacing: '0.04em',
                  fontFamily: '"PingFang SC", "Hiragino Sans GB", serif',
                }}>
                  {p.text}
                </p>
              </div>
              {p.translation && (
                <div style={{
                  marginTop: '8px',
                  marginLeft: 'clamp(0px, 8vw - 22px, 36px)',
                  padding: '8px 12px',
                  background: 'rgba(184,146,42,0.05)',
                  borderRadius: '6px',
                  fontSize: '14px',
                  color: 'var(--tx-2)',
                  lineHeight: 1.8,
                }}>
                  <span style={{ fontSize: '12px', color: 'var(--ac)', marginRight: '6px' }}>{UI_T.library.baihua}</span>
                  {p.translation}
                </div>
              )}
              {p.niNote && (
                <div style={{
                  marginTop: '8px',
                  marginLeft: 'clamp(0px, 8vw - 22px, 36px)',
                  padding: '8px 12px',
                  background: 'rgba(196,90,45,0.05)',
                  borderRadius: '6px',
                  fontSize: '14px',
                  color: 'var(--tx-2)',
                  lineHeight: 1.8,
                }}>
                  <span style={{ fontSize: '12px', color: 'var(--ji)', marginRight: '6px' }}>{UI_T.library.niNote}</span>
                  {p.niNote}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Điều hướng chương */}
        <div className="flex flex-col sm:flex-row sm:justify-between" style={{ marginTop: '24px', gap: '12px' }}>
          {prevIdx >= 0 ? (
            <Link
              href={`/library/${book.slug}/${prevIdx}`}
              style={{
                flex: 1,
                padding: '14px 18px',
                background: 'var(--bg-card)',
                border: '1px solid rgba(184,146,42,0.2)',
                borderRadius: '10px',
                textDecoration: 'none',
                color: 'var(--tx-0)',
              }}
            >
              <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em', marginBottom: '2px' }}>{UI_T.library.prev}</div>
              <div style={{ fontSize: '14px', lineHeight: 1.5, fontWeight: 500 }}>{chapterTitleLabel(book.chapters[prevIdx].title)}</div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
          {nextIdx < book.chapters.length ? (
            <Link
              href={`/library/${book.slug}/${nextIdx}`}
              style={{
                flex: 1,
                padding: '14px 18px',
                background: 'var(--bg-card)',
                border: '1px solid rgba(184,146,42,0.2)',
                borderRadius: '10px',
                textDecoration: 'none',
                color: 'var(--tx-0)',
                textAlign: 'right',
              }}
            >
              <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em', marginBottom: '2px' }}>{UI_T.library.next}</div>
              <div style={{ fontSize: '14px', lineHeight: 1.5, fontWeight: 500 }}>{chapterTitleLabel(book.chapters[nextIdx].title)}</div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </article>
    </div>
  );
}
