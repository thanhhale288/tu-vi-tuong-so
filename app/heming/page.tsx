'use client';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { UX_AI } from '@/lib/i18n/vi-ux-ai';
import { useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import BirthForm, { type BirthFormState } from '@/components/BirthForm';
import AiMarkdown from '@/components/AiMarkdown';
import { formToBirthInfo } from '@/lib/ziwei/share';
import { generateChart as buildChart } from '@/lib/ziwei/algorithm';
import {
  assertAiResponse, readAiStream, toAiFailure, aiFailureMessage, AiRequestError, type AiFailure,
} from '@/lib/sse-client';
import type { BirthInfo, ZiweiChart } from '@/lib/ziwei/types';

export default function HemingPage() {
  const router = useRouter();

  // ─── Trạng thái lá số hai bên ─────────────────────────────
  const [chartA, setChartA] = useState<ZiweiChart | null>(null);
  const [chartB, setChartB] = useState<ZiweiChart | null>(null);
  // Biểu mẫu hai bên được BirthForm đồng bộ về đây qua onFormSave; một nút chung kích hoạt xếp lá số
  const [formA, setFormA] = useState<BirthFormState | null>(null);
  const [formB, setFormB] = useState<BirthFormState | null>(null);

  // ─── Trạng thái luận hợp bàn bằng AI ─────────────────────
  const [analysis, setAnalysis] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [question, setQuestion] = useState('');
  const [analysisError, setAnalysisError] = useState<AiFailure | null>(null);
  const [interrupted, setInterrupted] = useState(false);
  // Bản open-source không có /api/heming: khi API trả 404 thì báo riêng, thay vì để người dùng thử lại mãi
  const [apiMissing, setApiMissing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const analysisRef = useRef<HTMLDivElement>(null);

  // ─── Xếp lá số (một lần gọi, trả về chart cho luồng chung) ──
  // Bản open-source không có backend /api/generate: dùng thẳng engine xếp lá số của repo ngay trên trình duyệt
  const generateChart = useCallback(async (info: BirthInfo): Promise<ZiweiChart | null> => {
    try {
      return buildChart(info);
    } catch {
      return null;
    }
  }, []);

  // Kiểm tra biểu mẫu đã điền đủ chưa
  const isFormReady = (f: BirthFormState | null): boolean =>
    !!(f && f.year && f.month && f.day && f.gender && (f.unknownTime || (f.clockHour !== '' && f.clockMinute !== '')));

  // ─── Cửa vào thống nhất: xếp lá số + luận hợp bàn ──────────
  const runAnalysis = useCallback(async (q?: string) => {
    setFormError(null);
    if (!isFormReady(formA) || !isFormReady(formB)) {
      setFormError(UI_T.heming.formError);
      return;
    }
    setAnalyzing(true);
    setAnalysis('');
    setAnalysisError(null);
    setApiMissing(false);
    setInterrupted(false);

    try {
      // Mỗi lần đều xếp lại theo biểu mẫu hiện tại, tránh dùng lại lá số cũ sau khi sửa thông tin sinh.
      const [cA, cB] = await Promise.all([
        generateChart(formToBirthInfo(formA!)),
        generateChart(formToBirthInfo(formB!)),
      ]);
      if (!cA || !cB) {
        setAnalysisError({ kind: 'bad-request' });
        setAnalyzing(false);
        return;
      }
      setChartA(cA);
      setChartB(cB);

      const res = await fetch('/api/heming', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chartA: cA, chartB: cB, question: q ?? undefined }),
      });
      const body = await assertAiResponse(res);

      const { text, interrupted: cut } = await readAiStream(body, {
        onText: setAnalysis,
        onInterrupted: () => setInterrupted(true),
      });
      if (!text && !cut) throw new AiRequestError({ kind: 'generic' });
      // Cuộn tới khu kết quả
      setTimeout(() => analysisRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (e) {
      const failure = toAiFailure(e);
      if (failure.kind === 'api-missing') setApiMissing(true);
      setAnalysisError(failure);
    } finally {
      setAnalyzing(false);
    }
  }, [formA, formB, generateChart]);

  // Màu nền/viền thẻ theo theme nằm trong CSS (.hm-surface, [data-theme]) thay vì suy từ state,
  // để không lệch với HTML server khi người dùng đã lưu giao diện sáng.
  const cardStyle = { borderRadius: '16px' };

  const labelStyle = {
    fontSize: '13px', letterSpacing: '0.2em', color: 'var(--ac-dim)',
    marginBottom: '16px', display: 'block', textTransform: 'uppercase' as const,
  };

  const hasResult = !!analysis || analyzing;
  const questions = [
    UI_T.heming.q1,
    UI_T.heming.q2,
    UI_T.heming.q3,
    UI_T.heming.q4,
    UI_T.heming.q5,
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-0)' }}>
      {/* Thanh trên */}
      <header
        className="hm-header"
      >
        <button
          type="button"
          onClick={() => router.push('/')}
          aria-label={UX_AI.heming.backLabel}
          className="hm-back"
        >
          <span aria-hidden="true" style={{ fontSize: '18px', lineHeight: 1 }}>‹</span>
          <span>{UI_T.heming.back}</span>
        </button>
        <div aria-hidden="true" style={{ width: '1px', height: '20px', background: 'var(--bdr-med)', flexShrink: 0 }} />
        <span className="hm-nav">{UI_T.heming.nav}</span>
        <div style={{ flex: 1 }} />
        <span className="hm-nav-sub">{UI_T.heming.navSub}</span>
      </header>

      {/* Thân trang */}
      <main className="hm-main">

        {/* Tiêu đề */}
        <div className="hm-hero">
          <div aria-hidden="true" style={{ fontSize: '28px', color: 'var(--ac)', opacity: 0.2, marginBottom: '12px' }}>☯</div>
          <h1 className="hm-title">{UI_T.heming.title}</h1>
          <p className="hm-sub">{UI_T.heming.sub}</p>
        </div>

        {/* Hai biểu mẫu */}
        <div className="hm-grid">
          {/* Bên A */}
          <section style={cardStyle} className="hm-card hm-surface" aria-label={UI_T.heming.sideA}>
            <span style={labelStyle}>{UI_T.heming.sideA}</span>
            <BirthForm
              hideSubmit
              onSubmit={() => {}}
              onFormSave={setFormA}
            />
          </section>

          {/* Bên B */}
          <section style={cardStyle} className="hm-card hm-surface" aria-label={UI_T.heming.sideB}>
            <span style={labelStyle}>{UI_T.heming.sideB}</span>
            <BirthForm
              hideSubmit
              onSubmit={() => {}}
              onFormSave={setFormB}
            />
          </section>
        </div>

        {/* ═══ Khung phân tích hợp bàn (trung tâm thị giác, luôn hiển thị) ═══ */}
        <section
          ref={analysisRef}
          aria-label={UX_AI.heming.resultLabel}
          className="hm-result hm-surface"
          style={{
            ...cardStyle,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: hasResult ? 'flex-start' : 'center',
          }}
        >
          {/* Tiêu đề khối */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: hasResult ? '20px' : '24px' }}>
            <span aria-hidden="true" style={{ color: 'var(--ac)', opacity: 0.6 }}>◉</span>
            <span style={{ fontSize: '12px', letterSpacing: '0.18em', color: 'var(--tx-3)', textTransform: 'uppercase', lineHeight: 1.5 }}>
              {UI_T.heming.block}
            </span>
          </div>

          {/* Các nhánh trạng thái */}
          {!analysis && !analyzing && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div className="hm-idle">{UI_T.heming.idle}</div>
              <button type="button" onClick={() => runAnalysis()} className="hm-start">
                {UI_T.heming.start}
              </button>
              {formError && (
                <div role="alert" style={{ marginTop: '20px', fontSize: '14px', lineHeight: 1.6, color: '#dc2626' }}>
                  {formError}
                </div>
              )}
            </div>
          )}

          {analyzing && !analysis && (
            <div role="status" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              padding: '40px 0', color: 'var(--tx-2)', fontSize: '14px', lineHeight: 1.6, textAlign: 'center',
            }}>
              <span className="ai-spinner" aria-hidden="true" />
              {UI_T.heming.loading}
            </div>
          )}

          {analysis && (
            <div aria-live="polite" aria-busy={analyzing}>
              <AiMarkdown text={analysis} streaming={analyzing} />
              {interrupted && !analyzing && <p role="status" className="ai-note">{UX_AI.interrupted}</p>}
            </div>
          )}

          {analysisError && !analyzing && (
            <div role="alert" className="ai-error" style={{ marginTop: '16px' }}>
              <span aria-hidden="true" style={{ color: 'var(--ac)' }}>⚠</span>
              <span className="ai-error-text">
                {aiFailureMessage(analysisError, {
                  apiMissing: UI_T.heming.apiMissing,
                  generic: UI_T.heming.retry,
                })}
              </span>
              {analysisError.kind === 'generic' && !apiMissing && (
                <button type="button" className="ai-retry ai-focus" onClick={() => runAnalysis(question || undefined)}>
                  {UX_AI.errors.retry}
                </button>
              )}
            </div>
          )}
        </section>

        {/* ═══ Hỏi tiếp về hợp bàn (chỉ hiện sau khi đã có phân tích) ═══ */}
        {analysis && (
          <div className="hm-follow">
            <div className="hm-follow-title">{UI_T.heming.followTitle}</div>

            {/* Câu hỏi gợi ý */}
            <div role="group" aria-label={UX_AI.heming.presetsLabel} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {questions.map(q => (
                <button
                  key={q}
                  type="button"
                  className="hm-chip"
                  onClick={() => { setQuestion(q); runAnalysis(q); }}
                  disabled={analyzing}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Ô nhập + nút hỏi tiếp */}
            <form
              className="hm-ask"
              onSubmit={e => { e.preventDefault(); if (!analyzing) runAnalysis(question || undefined); }}
            >
              <input
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder={UX_AI.heming.placeholder}
                aria-label={UX_AI.heming.inputLabel}
                enterKeyHint="send"
                autoComplete="off"
                disabled={analyzing}
                className="input-base hm-input"
              />
              <button type="submit" disabled={analyzing} className="hm-ask-btn">
                {analyzing && <span className="ai-spinner" aria-hidden="true" />}
                {analyzing ? UI_T.heming.asking : UI_T.heming.ask}
              </button>
            </form>
          </div>
        )}
      </main>

      <style>{`
        .hm-surface { background: rgba(255,255,255,0.9); border: 1px solid rgba(200,160,60,0.2); }
        [data-theme="dark"] .hm-surface { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.1); }
        .hm-header {
          position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 16px; height: 52px; padding: 0 24px;
          background: rgba(250,245,235,0.92); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--bdr);
        }
        [data-theme="dark"] .hm-header { background: rgba(2,8,16,0.88); }
        .hm-back {
          display: inline-flex; align-items: center; gap: 4px; min-height: 40px; padding: 0 8px 0 0;
          font-size: 14px; color: var(--tx-2); background: none; border: none; cursor: pointer; border-radius: 8px;
        }
        .hm-back:hover { color: var(--tx-0); }
        .hm-back:focus-visible, .hm-start:focus-visible, .hm-chip:focus-visible, .hm-ask-btn:focus-visible {
          outline: 2px solid var(--ac); outline-offset: 2px;
        }
        .hm-nav { font-size: 13px; color: var(--ac-dim); letter-spacing: 0.12em; white-space: nowrap; }
        .hm-nav-sub { font-size: 12px; color: var(--tx-3); text-align: right; }
        .hm-main { max-width: 1100px; margin: 0 auto; padding: 32px 24px 80px; }
        .hm-hero { text-align: center; margin-bottom: 32px; }
        .hm-title { font-size: 24px; font-weight: 600; letter-spacing: 0.08em; line-height: 1.4; color: var(--tx-0); margin-bottom: 8px; }
        .hm-sub { max-width: 40rem; margin: 0 auto; font-size: 14px; line-height: 1.7; color: var(--tx-2); }
        .hm-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; margin-bottom: 24px; }
        .hm-card { padding: 24px; min-width: 0; }
        .hm-result { padding: 32px; min-height: 320px; min-width: 0; }
        .hm-idle { font-size: 14px; color: var(--tx-2); margin: 0 auto 24px; max-width: 34rem; line-height: 1.75; }
        .hm-start {
          min-height: 48px; max-width: 100%; padding: 12px 36px; border-radius: var(--r-pill); border: none;
          background: linear-gradient(135deg, #9a6210, #c88020); color: #fff8e8;
          font-size: 15px; font-weight: 600; letter-spacing: 0.06em; line-height: 1.4; cursor: pointer;
          box-shadow: 0 4px 16px rgba(140,100,20,0.25); transition: transform 0.15s;
        }
        .hm-start:hover { transform: translateY(-1px); }
        .hm-follow { display: flex; flex-direction: column; gap: 12px; margin-top: 20px; }
        .hm-follow-title { font-size: 13px; letter-spacing: 0.08em; color: var(--tx-2); text-transform: uppercase; line-height: 1.5; }
        .hm-chip {
          min-height: 40px; max-width: 100%; padding: 8px 16px; border-radius: 20px;
          border: 1px solid var(--bdr-med); background: transparent; color: var(--tx-2);
          font-size: 14px; line-height: 1.4; text-align: left; cursor: pointer; transition: border-color 0.15s, color 0.15s;
        }
        .hm-chip:hover:not(:disabled) { border-color: var(--ac); color: var(--ac-dim); }
        .hm-chip:disabled { opacity: 0.5; cursor: not-allowed; }
        .hm-ask { display: flex; gap: 8px; align-items: stretch; }
        .hm-input { flex: 1; min-width: 0; min-height: 44px; font-size: 16px; }
        .hm-input:focus-visible { outline: none; border-color: var(--ac); box-shadow: 0 0 0 3px var(--ac-bg); }
        .hm-input:disabled { opacity: 0.6; }
        .hm-ask-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          min-height: 44px; min-width: 96px; padding: 0 20px; border-radius: var(--r-sm); border: none;
          background: var(--tx-0); color: var(--bg-0); font-size: 14px; font-weight: 500; white-space: nowrap;
          cursor: pointer; transition: opacity 0.15s;
        }
        .hm-ask-btn:hover:not(:disabled) { opacity: 0.88; }
        .hm-ask-btn:disabled { background: var(--bg-2); color: var(--tx-3); cursor: not-allowed; }
        @media (max-width: 900px) {
          .hm-grid { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 680px) {
          .hm-header { gap: 10px; padding: 0 12px; }
          .hm-nav-sub { display: none; }
          .hm-main { padding: 20px 14px 64px; }
          .hm-hero { margin-bottom: 24px; }
          .hm-title { font-size: 22px; }
          /* Mobile: bỏ khung ngoài vì BirthForm đã có khung riêng, tránh hai lớp thẻ lồng nhau */
          .hm-card { padding: 0 !important; background: transparent !important; border: none !important; }
          .hm-result { padding: 20px 16px; min-height: 260px; }
          .hm-start { width: 100%; padding: 12px 20px; }
          .hm-chip { flex: 1 1 100%; }
        }
        @media (max-width: 400px) {
          .hm-ask-btn { min-width: 80px; padding: 0 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hm-start { transition: none; }
        }
      `}</style>
    </div>
  );
}
