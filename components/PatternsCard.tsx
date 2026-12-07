'use client';
import { motion } from 'framer-motion';
import type { ZiweiChart } from '@/lib/ziwei/types';
import { detectPatterns } from '@/lib/ziwei/patterns';
import {
  patternConditionLine,
  patternDescription,
  patternLabel,
  patternSource,
} from '@/lib/i18n/vi-patterns';
import { palaceShort } from '@/lib/i18n/vi';
import { UI_T } from '@/lib/i18n/vi-ui-t';

const LevelStyle = {
  excellent: { dot: 'bg-amber-400', label: 'text-amber-500', badge: 'text-amber-500 bg-amber-500/10 border-amber-500/25' },
  good:      { dot: 'bg-sky-400',   label: 'text-sky-500',   badge: 'text-sky-500 bg-sky-500/10 border-sky-500/25' },
  neutral:   { dot: 'bg-slate-400', label: 'text-slate-400', badge: 'text-slate-400 bg-slate-500/10 border-slate-500/20' },
  caution:   { dot: 'bg-orange-500', label: 'text-orange-500', badge: 'text-orange-500 bg-orange-500/10 border-orange-500/25' },
};

export default function PatternsCard({ chart }: { chart: ZiweiChart }) {
  const patterns = detectPatterns(chart);
  if (patterns.length === 0) return null;
  const t = UI_T.patterns;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="ziwei-summary card-glass rounded-xl p-4 mb-4"
    >
      <div className="text-[12px] tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--t-faint)' }}>
        <span style={{ color: 'var(--t-gold)', opacity: 0.6 }}>◉</span>
        {t.title}
        <span className="text-[12px] ml-auto whitespace-nowrap" style={{ color: 'var(--t-faint)', opacity: 0.85 }}>{t.count(patterns.length)}</span>
      </div>
      <div className="space-y-2">
        {patterns.map((p, i) => {
          const st = LevelStyle[p.level];
          return (
            <motion.div
              key={`${p.name}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card-inner rounded-lg p-3"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5">
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${st.dot}`} />
                <span className={`text-[14px] leading-snug font-medium min-w-0 flex-1 basis-40 ${st.label}`}>{patternLabel(p.name)}</span>
                <div className="flex gap-1 ml-auto flex-shrink-0">
                  {p.palaces.slice(0, 2).map(pa => (
                    <span key={pa} className={`text-[11px] px-1.5 py-px rounded-full border ${st.badge}`}>
                      {palaceShort(pa)}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[14px] sm:text-[13px] leading-relaxed pl-3.5" style={{ color: 'var(--t-text2)' }}>
                {patternDescription(p.name, p.description)}
              </p>

              {p.conditions && (
                <div className="mt-2 pl-3.5 space-y-0.5">
                  {p.conditions.required.length > 0 && (
                    <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                      <span className="font-medium" style={{ color: 'var(--t-gold)' }}>{t.required}</span>
                      <span style={{ opacity: 0.6 }}> · </span>
                      {patternConditionLine(p.conditions.required)}
                    </div>
                  )}
                  {p.conditions.bonus && p.conditions.bonus.length > 0 && (
                    <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                      <span className="font-medium text-emerald-500">{t.bonus}</span>
                      <span style={{ opacity: 0.6 }}> · </span>
                      {patternConditionLine(p.conditions.bonus)}
                    </div>
                  )}
                  {p.conditions.breaking && p.conditions.breaking.length > 0 && (
                    <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                      <span className="font-medium text-orange-500">{t.breaking}</span>
                      <span style={{ opacity: 0.6 }}> · </span>
                      {patternConditionLine(p.conditions.breaking)}
                    </div>
                  )}
                </div>
              )}

              {p.source && (
                <div className="text-[12px] mt-1.5 pl-3.5" style={{ color: 'var(--t-faint)', opacity: 0.7 }}>
                  {t.source} · {patternSource(p.source)}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
