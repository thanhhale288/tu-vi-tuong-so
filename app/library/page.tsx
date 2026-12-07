/**
 * 古籍原典查询库 · 主页
 *
 * 列出所有收录古籍 + 全局搜索入口
 */

import Link from 'next/link';
import { ALL_BOOKS, TOTAL_PARAGRAPHS } from '@/lib/classics';
import LibrarySearch from './LibrarySearch';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { bookTitleLabel, dynastyLabel, bookAuthorLabel, bookIntroLabel } from '@/lib/i18n/vi-classics';

export const metadata = {
  title: 'Phương pháp Nghê sư · Kho cổ tịch · Toàn Tập / Toàn Thư / Tủy Cốt Phú',
  description: 'Tra cứu nguyên điển Tử Vi Đẩu Số: Toàn Tập, Toàn Thư, Tủy Cốt Phú — nguồn dẫn Nghê Hải Hạ «Thiên Kỷ»',
};

export default function LibraryHomePage() {
  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      {/* Thanh trên */}
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href="/" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.backHome}
        </Link>
        <div className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.06em' }}>
          {UI_T.library.nav}
        </div>
        <Link href="/chart" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.library.chart}
        </Link>
      </div>

      {/* Hero */}
      <div className="text-center px-5 sm:px-6 py-10 sm:py-16">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.4))' }} />
          <span style={{ fontSize: '12px', color: 'var(--ac)', letterSpacing: '0.12em', lineHeight: 1.6 }}>NI HAI XIA · CURRICULUM</span>
          <div style={{ height: '1px', width: '48px', background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.4))' }} />
        </div>
        <h1 style={{ fontSize: 'clamp(26px, 5vw, 42px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.01em', lineHeight: 1.3, marginBottom: '12px', textWrap: 'balance', maxWidth: '24ch', marginInline: 'auto' }}>
          {UI_T.library.hero}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--tx-2)', letterSpacing: '0.01em', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, textWrap: 'pretty' }}>
          Tra cứu nguyên điển uy tín Tử Vi Đẩu Số<br />
          Thu <strong style={{ color: 'var(--ac)' }}>{ALL_BOOKS.length}</strong> bộ · <strong style={{ color: 'var(--ac)' }}>{TOTAL_PARAGRAPHS}</strong> đoạn tinh hoa
        </p>
      </div>

      {/* Tìm kiếm */}
      <div className="max-w-2xl mx-auto px-5 sm:px-6 mb-10 sm:mb-12">
        <LibrarySearch />
      </div>

      {/* Danh sách cổ tịch */}
      <div className="max-w-5xl mx-auto px-5 sm:px-6 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_BOOKS.map(book => (
            <Link
              key={book.slug}
              href={`/library/${book.slug}`}
              style={{
                display: 'block',
                background: 'var(--bg-card)',
                border: '1px solid rgba(184,146,42,0.2)',
                borderRadius: '14px',
                padding: '24px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                boxShadow: '0 2px 8px rgba(184,146,42,0.06)',
              }}
              className="hover:shadow-lg"
            >
              <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.04em', marginBottom: '6px' }}>
                {dynastyLabel(book.dynasty)} · {bookAuthorLabel(book.author, true)}
              </div>
              <div style={{ fontSize: '20px', lineHeight: 1.4, fontWeight: 600, color: 'var(--tx-0)', marginBottom: '10px', letterSpacing: '0.01em' }}>
                《{bookTitleLabel(book.title)}》
              </div>
              <div style={{ fontSize: '14px', color: 'var(--tx-2)', lineHeight: 1.7, marginBottom: '14px' }}>
                {bookIntroLabel(book.intro)}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', fontSize: '12px', color: 'var(--tx-3)' }}>
                <span>{UI_T.library.chapters(book.chapters.length)}</span>
                <span style={{ color: 'rgba(184,146,42,0.4)' }}>·</span>
                <span>{UI_T.library.paragraphs(book.chapters.reduce((s, c) => s + c.paragraphs.length, 0))}</span>
              </div>
              <div style={{
                display: 'inline-flex',
                marginTop: '14px',
                fontSize: '13px',
                color: 'var(--ac)',
                letterSpacing: '0.02em',
                fontWeight: 500,
              }}>
                {UI_T.library.enter}
              </div>
            </Link>
          ))}
        </div>

        {/* Ghi chú cuối trang */}
        <div style={{ marginTop: '60px', padding: '24px', background: 'rgba(184,146,42,0.05)', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '12px', color: 'var(--ac-dim)', fontWeight: 600, letterSpacing: '0.02em', marginBottom: '8px' }}>
            {UI_T.library.about}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--tx-2)', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>
            {UI_T.library.aboutBody}
          </div>
        </div>
      </div>
    </div>
  );
}
