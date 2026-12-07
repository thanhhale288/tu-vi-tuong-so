/**
 * /library/[book] — 单部古籍目录页
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_BOOKS, getBookBySlug } from '@/lib/classics';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { bookTitleLabel, chapterTitleLabel, dynastyLabel, bookAuthorLabel, bookIntroLabel, chapterSubtitleLabel } from '@/lib/i18n/vi-classics';

export async function generateStaticParams() {
  return ALL_BOOKS.map(b => ({ book: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }) {
  const { book: slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};
  return {
    title: `«${bookTitleLabel(book.title, false)}» · ${dynastyLabel(book.dynasty)} · kho cổ tịch Tử Vi`,
    description: bookIntroLabel(book.intro),
  };
}

export default async function BookPage({ params }: { params: Promise<{ book: string }> }) {
  const { book: slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href="/library" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.backLib}
        </Link>
        <div className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em' }}>
          «{bookTitleLabel(book.title)}»
        </div>
        <Link href="/" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.home}
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-12">
        {/* Thông tin tên sách */}
        <div className="text-center mb-8 sm:mb-12">
          <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.05em', lineHeight: 1.6, marginBottom: '8px' }}>
            {dynastyLabel(book.dynasty)} · {bookAuthorLabel(book.author)}
          </div>
          <h1 style={{ fontSize: 'clamp(24px, 5.5vw, 40px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.01em', lineHeight: 1.3, marginBottom: '14px', textWrap: 'balance' }}>
            «{bookTitleLabel(book.title)}»
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--tx-2)', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto', textWrap: 'pretty' }}>
            {bookIntroLabel(book.intro)}
          </p>
        </div>

        {/* Mục lục chương */}
        <div style={{ background: 'var(--bg-card)', borderRadius: '14px', border: '1px solid rgba(184,146,42,0.2)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(184,146,42,0.15)', fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.05em' }}>
            {UI_T.library.chaptersDir}
          </div>
          {book.chapters.map((chapter, i) => (
            <Link
              key={i}
              href={`/library/${book.slug}/${i}`}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '14px',
                padding: '14px 20px',
                borderBottom: i === book.chapters.length - 1 ? 'none' : '1px dashed rgba(184,146,42,0.15)',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'background 0.15s',
              }}
              className="hover:bg-[rgba(184,146,42,0.08)]"
            >
              <div style={{ fontSize: '12px', color: 'var(--ac)', fontWeight: 600, minWidth: '40px', letterSpacing: '0.03em' }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '15px', lineHeight: 1.5, color: 'var(--tx-0)', fontWeight: 500, letterSpacing: '0.01em', marginBottom: '2px' }}>
                  {chapterTitleLabel(chapter.title)}
                </div>
                {chapter.subtitle && (
                  <div style={{ fontSize: '12px', color: 'var(--tx-3)' }}>
                    {chapterSubtitleLabel(chapter.subtitle)}
                  </div>
                )}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.03em' }}>
                {UI_T.library.paraCount(chapter.paragraphs.length)}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ac)' }}>→</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
