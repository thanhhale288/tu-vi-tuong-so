import Link from 'next/link';
import { UI_T } from '@/lib/i18n/vi-ui-t';

export const metadata = {
  title: 'Chính sách riêng tư · Lá số Tử Vi',
  description: 'Chính sách riêng tư của Lá số Tử Vi',
};

export default function PrivacyPage() {
  const t = UI_T.privacy;
  return (
    <main className="legal-doc" style={{ maxWidth: 720, margin: '0 auto', padding: '24px 20px 72px', color: 'var(--tx-1)', lineHeight: 1.75 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <Link href="/" className="inline-flex items-center min-h-[40px]" style={{ fontSize: 14, color: 'var(--ac)', textDecoration: 'none' }}>
          <span>{t.back}</span>
        </Link>
        <span style={{ fontSize: '12px', color: 'var(--ac)', letterSpacing: '0.08em' }}>{t.brand}</span>
      </div>

      <h1 style={{ fontSize: 'clamp(24px, 6vw, 30px)', fontWeight: 600, lineHeight: 1.3, marginBottom: 8, textWrap: 'balance' }}>{t.title}</h1>
      <p style={{ fontSize: 13, color: 'var(--tx-3)', marginBottom: 28 }}>{t.updated}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h1}</h2>
      <p>{t.p1}</p>
      <ul>
        <li>{t.li1}</li>
        <li>{t.li2}</li>
        <li>{t.li3}</li>
        <li>{t.li4}</li>
        <li>{t.li5}</li>
      </ul>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h2}</h2>
      <ul>
        <li>{t.u1}</li>
        <li>{t.u2}</li>
        <li>{t.u3}</li>
        <li>{t.u4}</li>
      </ul>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h3}</h2>
      <p>{t.p3}</p>
      <ul>
        <li>{t.s1}</li>
        <li>{t.s2}</li>
        <li>{t.s3}</li>
        <li>{t.s4}</li>
        <li>{t.s5}</li>
      </ul>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h4}</h2>
      <p>{t.p4}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h5}</h2>
      <ul>
        <li>{t.r1}</li>
        <li>{t.r2}</li>
        <li>{t.r3}</li>
      </ul>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h6}</h2>
      <p>{t.p6}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h7}</h2>
      <p>{t.p7}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h8}</h2>
      <p>{t.p8}</p>

      <p style={{ marginTop: 40, fontSize: 14 }}>
        <Link href="/terms" style={{ color: 'var(--ac)' }}>{t.footerTerms}</Link>
        {' · '}
        <Link href="/" style={{ color: 'var(--ac)' }}>{t.footerHome}</Link>
      </p>
    </main>
  );
}
