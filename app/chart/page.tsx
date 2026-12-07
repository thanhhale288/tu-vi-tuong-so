'use client';
import { useState } from 'react';
import BirthForm from '@/components/BirthForm';
import ChartBoard from '@/components/ChartBoard';
import InsightPanel from '@/components/InsightPanel';
import ChartSummary from '@/components/ChartSummary';
import { generateChart } from '@/lib/ziwei/algorithm';
import type { TimeFocus } from '@/components/TimeNav';
import type { BirthInfo, ZiweiChart, Palace } from '@/lib/ziwei/types';
import { VI } from '@/lib/i18n/vi';

/**
 * Trang xếp đĩa — demo engine open-source (đã Việt hóa UI).
 */
export default function ChartPage() {
  const [chart, setChart] = useState<ZiweiChart | null>(null);
  const [selectedPalace, setSelectedPalace] = useState<Palace | null>(null);
  // Vận hạn đang xem trên lá số (ChartBoard báo lên) — gửi kèm mọi yêu cầu AI
  const [timeFocus, setTimeFocus] = useState<TimeFocus>(() => ({ view: 'mingpan', year: new Date().getFullYear() }));
  const t = VI.chart;

  if (!chart) {
    return (
      <main className="px-4 sm:px-5 py-8 sm:py-12" style={{ maxWidth: 720, margin: '0 auto' }}>
        <h1 style={{ fontSize: 'clamp(24px, 6vw, 30px)', fontWeight: 700, lineHeight: 1.3, marginBottom: 8, textWrap: 'balance' }}>{t.title}</h1>
        <p style={{ color: 'var(--tx-2)', marginBottom: 28, fontSize: 15, lineHeight: 1.7, maxWidth: '60ch' }}>
          {t.subtitle}
          <br />
          {t.demoNote}
        </p>
        <BirthForm onSubmit={(info: BirthInfo) => setChart(generateChart(info))} />
      </main>
    );
  }

  return (
    <main className="px-3 sm:px-4 py-4 sm:py-6" style={{ maxWidth: 1280, margin: '0 auto' }}>
      <button
        type="button"
        onClick={() => { setChart(null); setSelectedPalace(null); }}
        style={{
          marginBottom: 16, padding: '8px 16px', minHeight: 40, cursor: 'pointer', fontSize: 14,
          border: '1px solid var(--bdr-heavy)', color: 'var(--tx-1)', borderRadius: 8, background: 'transparent',
        }}
      >
        {t.back}
      </button>

      <div
        className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(280px,440px)]"
        style={{ gap: 20, alignItems: 'start' }}
      >
        <div className="space-y-4">
          <ChartBoard chart={chart} onPalaceSelect={setSelectedPalace} onFocusChange={setTimeFocus} />
          <ChartSummary chart={chart} />
        </div>
        <InsightPanel chart={chart} selectedPalace={selectedPalace} focus={timeFocus} />
      </div>
    </main>
  );
}
