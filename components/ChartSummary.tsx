'use client';
import { motion } from 'framer-motion';
import type { ZiweiChart } from '@/lib/ziwei/types';
import { detectPatterns, getMingGongSummary } from '@/lib/ziwei/patterns';
import { VI, juLabel, palaceShort, siHuaLabel, starLabel, traitLabel, natureLabel, patternNameVi, patternDescVi, patternConditionLine, patternSource, ganzhiLabel, branchLabel } from '@/lib/i18n/vi';

interface ChartSummaryProps {
  chart: ZiweiChart;
}

const PatternLevelStyle = {
  excellent: { dot: 'bg-amber-400', label: 'text-amber-500', badge: 'text-amber-500 bg-amber-500/10 border-amber-500/25' },
  good: { dot: 'bg-sky-400', label: 'text-sky-500', badge: 'text-sky-500 bg-sky-500/10 border-sky-500/25' },
  neutral: { dot: 'bg-slate-400', label: 'text-slate-400', badge: 'text-slate-400 bg-slate-500/10 border-slate-500/20' },
  caution: { dot: 'bg-orange-500', label: 'text-orange-500', badge: 'text-orange-500 bg-orange-500/10 border-orange-500/25' },
};

export default function ChartSummary({ chart }: ChartSummaryProps) {
  const patterns = detectPatterns(chart);
  const { stars: mingStars, keywords, nature } = getMingGongSummary(chart);
  const currentDx = chart.daXians[chart.currentDaXianIndex];

  const siHuaSummary: { name: string; siHua: string; palaceName: string }[] = [];
  for (const palace of chart.palaces) {
    for (const star of palace.stars) {
      if (star.siHua) {
        siHuaSummary.push({ name: star.name, siHua: star.siHua, palaceName: palace.name });
      }
    }
  }
  const siHuaOrder = ['禄', '权', '科', '忌'];
  siHuaSummary.sort((a, b) => siHuaOrder.indexOf(a.siHua) - siHuaOrder.indexOf(b.siHua));
  const ts = VI.summary;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="ziwei-summary space-y-4"
    >
      {/* ── Tổng quan mệnh cách ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      >
      <div className="card-glass rounded-xl p-5">
        <div className="text-[12px] tracking-widest mb-4 flex items-center gap-2" style={{ color: 'var(--t-faint)' }}>
          <span style={{ color: 'var(--t-gold)', opacity: 0.6 }}>✦</span>
          {ts.overview}
        </div>

        <div className="flex flex-wrap items-start gap-x-6 gap-y-4">
          <div className="min-w-0 max-w-full">
            <div className="text-[12px] mb-1.5" style={{ color: 'var(--t-faint)', opacity: 0.85 }}>{ts.mingStars}</div>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              {mingStars.length > 0 ? (
                mingStars.map(s => (
                  <span key={s} className="font-bold text-lg leading-snug" style={{ color: 'var(--t-gold)' }}>{starLabel(s)}</span>
                ))
              ) : (
                <span className="text-sm" style={{ color: 'var(--t-faint)' }}>{ts.empty}</span>
              )}
            </div>
            {nature && (
              <div className="text-[12px] mt-1" style={{ color: 'var(--t-gold)', opacity: 0.75 }}>{natureLabel(nature)}</div>
            )}
          </div>

          {keywords.length > 0 && (
            <div className="min-w-0 max-w-full">
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--t-faint)', opacity: 0.85 }}>{ts.traits}</div>
              <div className="flex flex-wrap gap-1.5">
                {keywords.map(k => (
                  <span key={k} className="text-[12px] leading-snug px-2 py-0.5 rounded-full"
                    style={{
                      color: 'var(--t-gold)',
                      background: 'rgba(212,168,67,0.08)',
                      border: '1px solid rgba(212,168,67,0.15)',
                    }}>
                    {traitLabel(k)}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="w-full sm:w-auto sm:ml-auto sm:text-right">
            <div className="text-[12px] mb-1" style={{ color: 'var(--t-faint)', opacity: 0.85 }}>{ts.juAndDaxian}</div>
            <div className="text-[13px]" style={{ color: 'var(--t-text2)' }}>{juLabel(chart.wuxingJuName)}</div>
            {currentDx && (
              <div className="text-[13px] text-purple-500 mt-0.5">
                {ts.agePalace(currentDx.startAge, currentDx.endAge, palaceShort(currentDx.palaceName))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 pt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px]"
          style={{ borderTop: '1px solid var(--t-border)', color: 'var(--t-faint)' }}>
          <span>{ts.solar} {chart.birthInfo.year}-{chart.birthInfo.month}-{chart.birthInfo.day}</span>
          <span>
            {ts.lunar} {chart.lunarInfo.lunarYear}/{chart.lunarInfo.isLeapMonth ? `${ts.leapMonth} ` : ''}
            {chart.lunarInfo.lunarMonth}/{chart.lunarInfo.lunarDay}
          </span>
          <span>{ts.yearHour(ganzhiLabel(chart.lunarInfo.yearStem, chart.lunarInfo.yearBranch), branchLabel(chart.birthInfo.hour))}</span>
          <span>{ts.mingShen(branchLabel(chart.mingGongBranch), branchLabel(chart.shenGongBranch))}</span>
        </div>
      </div>
      </motion.div>

      {/* ── Tứ hóa bản mệnh ── */}
      {siHuaSummary.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
        <div className="card-glass rounded-xl p-4">
          <div className="text-[12px] tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--t-faint)' }}>
            <span style={{ color: 'var(--t-gold)', opacity: 0.6 }}>◆</span>
            {ts.natalSihua}
          </div>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
            {siHuaSummary.map(({ name, siHua, palaceName }) => {
              const colors: Record<string, { text: string; bg: string; border: string }> = {
                '禄': { text: 'var(--sh-lu-tx)', bg: 'rgba(74,222,128,0.06)', border: 'rgba(74,222,128,0.2)' },
                '权': { text: 'var(--sh-quan-tx)', bg: 'rgba(96,165,250,0.06)', border: 'rgba(96,165,250,0.2)' },
                '科': { text: 'var(--sh-ke-tx)', bg: 'rgba(250,204,21,0.06)', border: 'rgba(250,204,21,0.2)' },
                '忌': { text: 'var(--sh-ji-tx)', bg: 'rgba(248,113,113,0.06)', border: 'rgba(248,113,113,0.2)' },
              };
              const c = colors[siHua] || colors['禄'];
              return (
                <div key={name + siHua}
                  className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-3 py-2 rounded-lg text-[13px] leading-snug min-w-0"
                  style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
                >
                  <span className="font-medium">{starLabel(name)}</span>
                  <div className="flex items-center gap-1.5 text-right">
                    <span style={{ opacity: 0.6 }} className="text-[12px]">{palaceShort(palaceName)}</span>
                    <span className="font-bold">{ts.hua(siHuaLabel(siHua))}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </motion.div>
      )}

      {/* ── Nhận diện cách cục ── */}
      {patterns.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
        <div className="card-glass rounded-xl p-4">
          <div className="text-[12px] tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--t-faint)' }}>
            <span style={{ color: 'var(--t-gold)', opacity: 0.6 }}>◉</span>
            {ts.patterns}
            <span className="text-[12px] ml-auto whitespace-nowrap" style={{ color: 'var(--t-faint)', opacity: 0.85 }}>{ts.patternCount(patterns.length)}</span>
          </div>
          <div className="space-y-2">
            {patterns.map((p, i) => {
              const st = PatternLevelStyle[p.level];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                  className="card-inner rounded-lg p-3"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${st.dot}`} />
                    <span className={`text-[14px] leading-snug font-medium min-w-0 flex-1 basis-40 ${st.label}`}>{patternNameVi(p.name)}</span>
                    <div className="flex gap-1 ml-auto flex-shrink-0">
                      {p.palaces.slice(0, 2).map(pa => (
                        <span key={pa} className={`text-[11px] px-1.5 py-px rounded-full border ${st.badge}`}>
                          {palaceShort(pa)}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[14px] sm:text-[13px] leading-relaxed pl-3.5" style={{ color: 'var(--t-text2)' }}>
                    {patternDescVi(p.name, p.description)}
                  </p>

                  {p.conditions && (
                    <div className="mt-2 pl-3.5 space-y-0.5">
                      {p.conditions.required.length > 0 && (
                        <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                          <span className="font-medium" style={{ color: 'var(--t-gold)' }}>{ts.required}</span>
                          <span style={{ opacity: 0.6 }}> · </span>
                          {patternConditionLine(p.conditions.required)}
                        </div>
                      )}
                      {p.conditions.bonus && p.conditions.bonus.length > 0 && (
                        <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                          <span className="font-medium text-emerald-500">{ts.bonus}</span>
                          <span style={{ opacity: 0.6 }}> · </span>
                          {patternConditionLine(p.conditions.bonus)}
                        </div>
                      )}
                      {p.conditions.breaking && p.conditions.breaking.length > 0 && (
                        <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.85 }}>
                          <span className="font-medium text-orange-500">{ts.breaking}</span>
                          <span style={{ opacity: 0.6 }}> · </span>
                          {patternConditionLine(p.conditions.breaking)}
                        </div>
                      )}
                    </div>
                  )}

                  {p.source && (
                    <div className="text-[12px] mt-1.5 pl-3.5" style={{ color: 'var(--t-faint)', opacity: 0.5 }}>
                      {ts.source} · {patternSource(p.source)}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
        </motion.div>
      )}

      {/* ── Hành trình đại hạn ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.88, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
      <div className="card-glass rounded-xl p-4">
        <div className="text-[12px] tracking-widest mb-3 flex items-center gap-2" style={{ color: 'var(--t-faint)' }}>
          <span className="text-purple-500/60">◎</span>
          {ts.daxianCourse}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {chart.daXians.slice(0, 9).map((dx, i) => {
            const isCurrent = i === chart.currentDaXianIndex;
            return (
              <div
                key={i}
                className="text-[12px] px-2 py-2 rounded-lg text-center transition-colors"
                style={{
                  border: isCurrent
                    ? '1px solid rgba(147,51,234,0.4)'
                    : '1px solid var(--t-border)',
                  background: isCurrent ? 'rgba(147,51,234,0.08)' : 'transparent',
                  color: isCurrent ? 'var(--sh-purple-tx)' : 'var(--t-faint)',
                }}
              >
                <div className="font-mono tabular-nums">{dx.startAge}~{dx.endAge}</div>
                <div className="text-[12px] mt-0.5" style={{ opacity: 0.7 }}>{palaceShort(dx.palaceName)}</div>
              </div>
            );
          })}
        </div>
      </div>
      </motion.div>
    </motion.div>
  );
}
