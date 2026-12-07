/**
 * /knowledge/[star]/[topic] — SEO 落地页
 *
 * 14 主星 × 13 topic = 182 个独立 URL
 * 每页含完整的 STAR_DB 4 段论断（一句话定调/核心论断/命盘依据/经典出处）
 *
 * SEO 要点：
 *  - title 含主关键词（如"紫微入命宫·倪海厦体系详解"）
 *  - description 用 dingdiao（一句话定调）
 *  - JSON-LD Article 结构化数据
 *  - 内链：同主星其他 12 宫 + 同宫其他 13 主星
 *  - generateStaticParams 静态生成，零运行时开销
 */

import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { TopicKey } from '@/lib/ziwei/db-analysis';
import {
  ALL_STARS,
  ALL_TOPICS,
  getKnowledge,
  getAllKnowledgeRoutes,
  STAR_BRIEF_SEO,
  STAR_TO_SLUG,
  SLUG_TO_STAR,
} from '@/lib/seo/knowledge';
import { SITE_URL } from '@/lib/site';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { starLabel, starShort, palaceDisplay } from '@/lib/i18n/vi-stars';
import { topicLabel } from '@/lib/i18n/vi-topics';

// Cho phép tham số động: nếu tổ hợp star/topic không nằm trong generateStaticParams
// thì vẫn render theo nhu cầu lúc chạy, tránh 404 do mã hóa URL chữ Hán
export const dynamicParams = false;

export async function generateStaticParams() {
  const routes = getAllKnowledgeRoutes();
  // URL dùng slug pinyin thay chữ Hán, tránh lỗi biên định tuyến chữ Hán trên Vercel/CDN
  return routes.map(r => ({ star: r.slug, topic: r.topic }));
}

export async function generateMetadata({ params }: { params: Promise<{ star: string; topic: string }> }) {
  const { star: slug, topic } = await params;
  const star = SLUG_TO_STAR[slug];
  if (!star) return {};
  const data = getKnowledge(star, topic as TopicKey);
  if (!data.exists) return {};

  const starVi = starShort(star);
  const palaceVi = palaceDisplay(data.palaceName, false);
  const topicVi = topicLabel(topic);
  const title = `${starVi} (${star}) vào ${palaceVi} · ${topicVi} · hệ Nghê Hải Hạ`;
  const description = data.parsed.dingdiao
    || `Luận ${starVi} vào ${palaceVi} — hệ Nghê Hải Hạ «Thiên Kỷ» và cổ tịch Tử Vi Đẩu Số.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/knowledge/${slug}/${topic}`,
    },
    alternates: {
      canonical: `${SITE_URL}/knowledge/${slug}/${topic}`,
    },
    keywords: [
      'Tử Vi Đẩu Số', 'Nghê Hải Hạ', starVi, palaceVi, topicVi,
      star, data.palaceName,
    ],
  };
}

export default async function KnowledgePage({ params }: { params: Promise<{ star: string; topic: string }> }) {
  const { star: slug, topic } = await params;
  const star = SLUG_TO_STAR[slug];
  if (!star) notFound();
  const data = getKnowledge(star, topic as TopicKey);
  if (!data.exists) notFound();

  // Các chuyên đề khác của cùng chính tinh
  const otherTopicsForStar = ALL_TOPICS.filter(t => t !== topic && getKnowledge(star, t).exists);
  // Các chính tinh khác trong cùng chuyên đề
  const otherStarsForTopic = ALL_STARS.filter(s => s !== star && getKnowledge(s, topic as TopicKey).exists);

  // JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${starShort(star)} vào ${palaceDisplay(data.palaceName, false)} · ${topicLabel(topic)}`,
    description: data.parsed.dingdiao,
    author: { '@type': 'Organization', name: 'Nghiên cứu Tử Vi · Nghê Hải Hạ chính tông' },
    publisher: {
      '@type': 'Organization',
      name: 'Nghiên cứu Tử Vi',
      url: SITE_URL,
    },
    datePublished: '2026-04-28',
    dateModified: '2026-04-28',
    mainEntityOfPage: `${SITE_URL}/knowledge/${slug}/${topic}`,
    articleSection: 'Tử Vi Đẩu Số · hệ Nghê Hải Hạ',
    keywords: ['Tử Vi Đẩu Số', starShort(star), palaceDisplay(data.palaceName, false), topicLabel(topic)].join(', '),
  };

  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Thanh trên */}
      <div className="px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-x-4"
        style={{ borderBottom: '1px solid rgba(184,146,42,0.15)', background: 'var(--bg-page)' }}>
        <Link href="/" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.knowledge.home}
        </Link>
        <div className="hidden sm:block" style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.06em' }}>
          {UI_T.knowledge.nav}
        </div>
        <Link href="/chart" className="inline-flex items-center min-h-[40px] whitespace-nowrap" style={{ fontSize: '13px', color: 'var(--ac)', letterSpacing: '0.04em', textDecoration: 'none' }}>
          {UI_T.knowledge.startChart}
        </Link>
      </div>

      <article className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-12">
        {/* Đường dẫn breadcrumb */}
        <nav aria-label="breadcrumb" style={{ fontSize: '12px', lineHeight: 1.8, color: 'var(--tx-3)', letterSpacing: '0.02em', marginBottom: '16px' }}>
          <Link href="/" style={{ color: 'var(--tx-3)', textDecoration: 'none' }}>{UI_T.knowledge.breadcrumbHome}</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <Link href="/knowledge" style={{ color: 'var(--tx-3)', textDecoration: 'none' }}>{UI_T.knowledge.breadcrumbKnowledge}</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span>{star}</span>
          <span style={{ margin: '0 8px' }}>·</span>
          <span style={{ color: 'var(--ac)' }}>{palaceDisplay(data.palaceName)}</span>
        </nav>

        {/* Khu tiêu đề */}
        <header style={{ marginBottom: '36px' }}>
          <div style={{ fontSize: '12px', color: 'var(--tx-3)', letterSpacing: '0.06em', marginBottom: '8px' }}>
            {topicLabel(topic)} · hệ Nghê Hải Hạ
          </div>
          <h1 style={{ fontSize: 'clamp(26px, 6vw, 44px)', fontWeight: 700, color: 'var(--tx-0)', letterSpacing: '0.01em', lineHeight: 1.3, textWrap: 'balance' }}>
            {starLabel(star)} vào {palaceDisplay(data.palaceName)}
          </h1>
          {STAR_BRIEF_SEO[star] && (
            <p style={{ fontSize: '14px', color: 'var(--tx-2)', marginTop: '14px', lineHeight: 1.8, maxWidth: '65ch' }}>
              {STAR_BRIEF_SEO[star]}
            </p>
          )}
        </header>

        {/* Nội dung 4 đoạn */}
        {data.parsed.dingdiao && (
          <Section title={UI_T.knowledge.dingdiao} gradient>
            <p style={{ fontSize: '17px', color: 'var(--tx-0)', lineHeight: 1.85, fontWeight: 500, letterSpacing: '0.01em' }}>
              {data.parsed.dingdiao}
            </p>
          </Section>
        )}

        {data.parsed.lundian && (
          <Section title={UI_T.knowledge.lundian}>
            <div style={{ fontSize: '15px', color: 'var(--tx-0)', lineHeight: 2, letterSpacing: '0.02em', whiteSpace: 'pre-wrap' }}>
              {data.parsed.lundian}
            </div>
          </Section>
        )}

        {data.parsed.yiju && (
          <Section title={UI_T.knowledge.yiju}>
            <div style={{ fontSize: '15px', color: 'var(--tx-0)', lineHeight: 1.9, letterSpacing: '0.01em', whiteSpace: 'pre-wrap' }}>
              {data.parsed.yiju}
            </div>
          </Section>
        )}

        {data.parsed.chuchu && (
          <Section title={UI_T.knowledge.chuchu} minimal>
            <div style={{ fontSize: '14px', color: 'var(--tx-2)', lineHeight: 1.9, letterSpacing: '0.01em', whiteSpace: 'pre-wrap' }}>
              {data.parsed.chuchu}
            </div>
          </Section>
        )}

        {/* CTA */}
        <div style={{
          margin: '40px 0 30px',
          padding: '24px',
          background: 'linear-gradient(135deg, rgba(212,169,72,0.15) 0%, rgba(184,146,42,0.06) 100%)',
          borderRadius: '14px',
          border: '1px solid rgba(184,146,42,0.3)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '14px', color: 'var(--tx-0)', fontWeight: 600, letterSpacing: '0.03em', marginBottom: '6px' }}>
            {UI_T.knowledge.ctaAsk(topicLabel(topic))}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--tx-2)', marginBottom: '16px' }}>
            {UI_T.knowledge.ctaSub}
          </div>
          <Link href="/chart" style={{
            display: 'inline-block',
            padding: '13px 28px',
            lineHeight: 1.4,
            background: 'linear-gradient(135deg, #d4a948 0%, #b8922a 100%)',
            color: 'white',
            borderRadius: '999px',
            fontSize: '14px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textDecoration: 'none',
            boxShadow: '0 4px 12px rgba(184,146,42,0.3)',
          }}>
            {UI_T.knowledge.ctaBtn}
          </Link>
        </div>

        {/* Liên kết nội bộ: chuyên đề khác của cùng chính tinh */}
        <Section title={UI_T.knowledge.otherPalaces(starShort(star))} minimal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {otherTopicsForStar.map(t => {
              const d = getKnowledge(star, t);
              return (
                <Link
                  key={t}
                  href={`/knowledge/${slug}/${t}`}
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.4,
                    padding: '9px 14px',
                    background: 'var(--bg-card)',
                    border: '1px solid rgba(184,146,42,0.25)',
                    borderRadius: '999px',
                    color: 'var(--tx-2)',
                    textDecoration: 'none',
                  }}
                >
                  {starShort(star)} vào {palaceDisplay(d.palaceName, false)}
                </Link>
              );
            })}
          </div>
        </Section>

        {/* Liên kết nội bộ: chính tinh khác trong cùng chuyên đề */}
        <Section title={UI_T.knowledge.otherStars(palaceDisplay(data.palaceName, false))} minimal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {otherStarsForTopic.slice(0, 13).map(s => (
              <Link
                key={s}
                href={`/knowledge/${STAR_TO_SLUG[s]}/${topic}`}
                style={{
                  fontSize: '13px',
                  lineHeight: 1.4,
                  padding: '9px 14px',
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(184,146,42,0.25)',
                  borderRadius: '999px',
                  color: 'var(--tx-2)',
                  textDecoration: 'none',
                }}
              >
                {starShort(s)} vào {palaceDisplay(data.palaceName, false)}
              </Link>
            ))}
          </div>
        </Section>

        {/* Liên kết kho cổ tịch */}
        <div style={{
          marginTop: '40px',
          padding: '16px 20px',
          background: 'rgba(184,146,42,0.04)',
          border: '1px dashed rgba(184,146,42,0.25)',
          borderRadius: '10px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '12px', color: 'var(--ac-dim)', letterSpacing: '0.02em', marginBottom: '6px' }}>
            {UI_T.knowledge.wantClassic}
          </div>
          <Link href="/library" style={{ fontSize: '13px', color: 'var(--ac)', fontWeight: 500, letterSpacing: '0.03em', textDecoration: 'none' }}>
            {UI_T.knowledge.classicLink}
          </Link>
        </div>
      </article>

      {/* Chân trang */}
      <footer style={{ borderTop: '1px solid rgba(184,146,42,0.15)', padding: '20px 20px', textAlign: 'center', fontSize: '12px', lineHeight: 1.7, color: 'var(--tx-3)', letterSpacing: '0.03em' }}>
        <div style={{ marginBottom: '6px' }}>{UI_T.knowledge.footer}</div>
        <div style={{ opacity: 0.85 }}>{UI_T.knowledge.footer2}</div>
      </footer>
    </div>
  );
}

function Section({ title, children, gradient, minimal }: { title: string; children: React.ReactNode; gradient?: boolean; minimal?: boolean }) {
  return (
    <section style={{ marginBottom: minimal ? '24px' : '32px' }}>
      <h2 style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px',
        lineHeight: 1.4,
        color: 'var(--ac)',
        fontWeight: 600,
        letterSpacing: '0.03em',
        marginBottom: '12px',
      }}>
        <span style={{ width: '4px', height: '14px', background: 'var(--ac)', borderRadius: '2px' }} />
        {title}
      </h2>
      <div style={{
        background: gradient
          ? 'linear-gradient(135deg, rgba(212,169,72,0.12) 0%, rgba(184,146,42,0.04) 100%)'
          : 'white',
        border: '1px solid rgba(184,146,42,0.15)',
        borderRadius: '10px',
        padding: minimal ? '14px 18px' : '20px 22px',
      }}>
        {children}
      </div>
    </section>
  );
}
