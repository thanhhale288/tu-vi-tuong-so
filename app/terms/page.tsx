import Link from 'next/link';
import { UI_T } from '@/lib/i18n/vi-ui-t';

export const metadata = {
  title: 'Điều khoản dịch vụ · Lá số Tử Vi',
  description: 'Điều khoản dịch vụ và thỏa thuận người dùng Lá số Tử Vi',
};

export default function TermsPage() {
  const t = UI_T.terms;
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

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h2}</h2>
      <p>{t.p2}</p>
      <ul>
        <li>{t.u1}</li>
        <li>{t.u2}</li>
        <li>{t.u3}</li>
        <li>{t.u4}</li>
      </ul>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h3}</h2>
      <p><strong>{t.p3a}</strong></p>
      <p style={{ marginTop: 12 }}>{t.p3b}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h4}</h2>
      <p>{t.p4a}</p>
      <p>{t.p4b}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h5}</h2>
      <p>{t.p5}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h6}</h2>
      <p>{t.p6}</p>

      <h2 style={{ fontSize: 18, lineHeight: 1.4, marginTop: 32, marginBottom: 12, textWrap: 'balance' }}>{t.h7}</h2>
      <p>{t.p7}</p>

      <p style={{ marginTop: 40, fontSize: 14 }}>
        <Link href="/privacy" style={{ color: 'var(--ac)' }}>{t.footerPrivacy}</Link>
        {' · '}
        <Link href="/" style={{ color: 'var(--ac)' }}>{t.footerHome}</Link>
      </p>
    </main>
  );
}
