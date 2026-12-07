/**
 * /knowledge — kho tri thức (14 chính tinh × 13 cung)
 */

import Link from 'next/link';
import { ALL_STARS, ALL_TOPICS, getKnowledge, STAR_TO_SLUG } from '@/lib/seo/knowledge';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { starLabel, starShort } from '@/lib/i18n/vi-stars';
import { palaceDisplay } from '@/lib/i18n/vi-stars';
import { STAR_BRIEF_VI, topicLabel } from '@/lib/i18n/vi-topics';

export const metadata = {
  title: 'Kho tri thức Tử Vi Đẩu Số · 14 chính tinh × 13 cung · hệ Nghê Hải Hạ',
  description:
    'Kho tri thức dựa hệ Nghê Hải Hạ «Thiên Kỷ» và cổ tịch «Tử Vi Đẩu Số Toàn Tập» / «Tủy Cốt Phú». Bao phủ luận đoán 14 chính tinh tại 13 cung.',
  keywords: ['Tử Vi Đẩu Số', 'Nghê Hải Hạ', '14 chính tinh', '12 cung', 'Tủy Cốt Phú'],
};

export default function KnowledgeHomePage() {
  const t = UI_T.knowledge;
  const total = ALL_STARS.length * ALL_TOPICS.length;

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href="/" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {t.home}
        </Link>
        <div className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.06em' }}>
          {t.nav}
        </div>
        <Link href="/library" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {t.classics}
        </Link>
      </div>

      <div className="text-center px-5 sm:px-6 py-10 sm:py-14">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="hidden min-[400px]:block" style={{ height: '1px', width: '40px', background: 'linear-gradient(to right, transparent, rgba(184,146,42,0.4))' }} />
          <span style={{ fontSize: '12px', color: 'var(--ac)', letterSpacing: '0.25em' }}>KNOWLEDGE BASE</span>
          <div className="hidden min-[400px]:block" style={{ height: '1px', width: '40px', background: 'linear-gradient(to left, transparent, rgba(184,146,42,0.4))' }} />
        </div>
        <h1 style={{ fontSize: 'clamp(26px, 5vw, 42px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.02em', lineHeight: 1.3, marginBottom: '12px', textWrap: 'balance', maxWidth: '22ch', marginInline: 'auto' }}>
          {t.hero}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--tx-2)', letterSpacing: '0.01em', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, textWrap: 'pretty' }}>
          14 chính tinh × 13 cung = <strong style={{ color: 'var(--ac)' }}>{total}</strong> chuyên đề<br />
          Biên soạn theo hệ Nghê Hải Hạ «Thiên Kỷ» · có dẫn cổ tịch
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 pb-16 sm:pb-20">
        <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.15em', textAlign: 'center', marginBottom: '20px' }}>
          {t.fourteen}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {ALL_STARS.map(star => (
            <Link
              key={star}
              href={`/knowledge/${STAR_TO_SLUG[star]}/overview`}
              style={{
                display: 'block',
                padding: '14px 10px',
                background: 'var(--bg-card)',
                border: '1px solid rgba(184,146,42,0.2)',
                borderRadius: '10px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.2s',
              }}
              className="hover:shadow-md hover:border-amber-400"
            >
              <div style={{ fontSize: '16px', lineHeight: 1.4, fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.02em' }}>
                {starShort(star)}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--tx-3)', marginTop: 4 }}>({star})</div>
            </Link>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 space-y-4">
          {ALL_STARS.map(star => (
            <div key={star} style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(184,146,42,0.18)',
              borderRadius: '12px',
              padding: '16px 16px 18px',
            }} className="sm:!p-[18px_22px]">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-2">
                <span style={{ fontSize: '20px', lineHeight: 1.4, fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.02em' }}>
                  {starShort(star)}
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--tx-3)', marginLeft: 6 }}>({star})</span>
                </span>
                <span className="hidden sm:inline" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.1em' }}>
                  ZI WEI · 14 STARS
                </span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--tx-2)', lineHeight: 1.75, marginBottom: '12px', maxWidth: '65ch' }}>
                {STAR_BRIEF_VI[star] || ''}
              </p>
              <div className="flex flex-wrap gap-2">
                {ALL_TOPICS.map(topicKey => {
                  const k = getKnowledge(star, topicKey);
                  if (!k.exists) return null;
                  return (
                    <Link
                      key={topicKey}
                      href={`/knowledge/${STAR_TO_SLUG[star]}/${topicKey}`}
                      className="inline-flex items-center min-h-[36px] sm:min-h-0"
                      style={{
                        fontSize: '13px',
                        lineHeight: 1.4,
                        padding: '6px 12px',
                        background: 'rgba(184,146,42,0.06)',
                        border: '1px solid rgba(184,146,42,0.15)',
                        borderRadius: '999px',
                        color: 'var(--tx-2)',
                        textDecoration: 'none',
                      }}
                    >
                      {t.enterPalace(palaceDisplay(k.palaceName, false), topicLabel(topicKey))}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
