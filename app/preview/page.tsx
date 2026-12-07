'use client';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ScrollIntro from '@/components/ScrollIntro';

export default function PreviewPage() {
  const router = useRouter();
  // replayKey dùng để reset ScrollIntro (khi người dùng bấm "phát lại")
  const [replayKey, setReplayKey] = useState(0);
  const [done, setDone] = useState(false);

  return (
    <>
      {/* Hoạt cảnh mở đầu cuộn trục */}
      <ScrollIntro key={replayKey} onComplete={() => setDone(true)} />

      {/* Bảng "giới thiệu bản mẫu + nút thao tác" sau khi hoạt cảnh kết thúc */}
      {done && (
        <main style={{
          minHeight: '100vh',
          background: '#0d0a08',
          color: '#e8dcc4',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '40px 20px',
          fontFamily: 'var(--font)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#c89647', marginBottom: '16px' }}>
            SCROLL · INTRO · PREVIEW
          </div>
          <h1 style={{
            fontSize: 'clamp(26px, 6vw, 40px)',
            lineHeight: 1.3,
            textWrap: 'balance',
            letterSpacing: '0.07em',
            color: '#e8dcc4',
            marginBottom: '16px',
            fontWeight: 600,
          }}>
            {UI_T.preview.title}
          </h1>
          <p style={{
            fontSize: '15px', color: '#b8a888',
            maxWidth: '500px', lineHeight: 1.8,
            letterSpacing: '0.03em',
            marginBottom: '40px',
            fontFamily: 'var(--font)',
          }}>
            {UI_T.preview.body}
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
            <button
              onClick={() => { setDone(false); setReplayKey(k => k + 1); }}
              style={{
                background: '#a8302a',
                color: '#f5ecd7',
                padding: '14px 28px',
                fontSize: '14px',
                fontFamily: 'var(--font)',
                letterSpacing: '0.04em',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {UI_T.preview.replay}
            </button>
            <button
              onClick={() => router.push('/')}
              style={{
                background: 'transparent',
                color: '#e8dcc4',
                padding: '14px 28px',
                fontSize: '14px',
                fontFamily: 'var(--font)',
                letterSpacing: '0.04em',
                border: '1px solid rgba(232,220,196,0.25)',
                cursor: 'pointer',
              }}
            >
              {UI_T.preview.enterHome}
            </button>
          </div>

          <div style={{
            marginTop: '40px', fontSize: '13px', color: '#8a7a5c',
            letterSpacing: '0.02em',
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 16px',
          }}>
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>{UI_T.preview.original}</Link>
            <span>·</span>
            <Link href="/chart" style={{ color: 'inherit', textDecoration: 'none' }}>{UI_T.preview.chart}</Link>
            <span>·</span>
            <Link href="/heming" style={{ color: 'inherit', textDecoration: 'none' }}>{UI_T.preview.heming}</Link>
          </div>

          {/* Chú thích dòng thời gian */}
          <div style={{
            marginTop: '48px',
            padding: '20px 20px',
            width: '100%',
            border: '1px solid rgba(232,220,196,0.12)',
            maxWidth: '500px',
            fontSize: '13px',
            color: '#b8a888',
            lineHeight: 1.8,
            letterSpacing: '0.03em',
            fontFamily: 'var(--font)',
            textAlign: 'left',
          }}>
            <div style={{ color: '#c89647', marginBottom: '12px', letterSpacing: '0.03em', fontSize: '12px' }}>{UI_T.preview.timeline}</div>
            <div>{UI_T.preview.t1}</div>
            <div>{UI_T.preview.t2}</div>
            <div>{UI_T.preview.t3}</div>
            <div>{UI_T.preview.t4}</div>
            <div style={{ marginTop: '12px', color: '#8a7a5c', fontSize: '12px' }}>
              {UI_T.preview.skipHint}
            </div>
          </div>
        </main>
      )}
    </>
  );
}
