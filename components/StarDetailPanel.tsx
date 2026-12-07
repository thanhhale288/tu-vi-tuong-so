'use client';
import { motion, AnimatePresence } from 'framer-motion';
import type { Star } from '@/lib/ziwei/types';
import { STAR_DESCRIPTIONS } from '@/lib/ziwei/constants';
import { STAR_DETAILS_VI, LUCKY_STAR_TEXT_VI, SHA_STAR_TEXT_VI } from '@/lib/i18n/vi-star-details';
import { starLabel, localizeZiweiText } from '@/lib/i18n/vi-stars';
import { palaceLabel, SIHUA_VI } from '@/lib/i18n/vi';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { UX_SITE } from '@/lib/i18n/vi-ux-site';

interface StarDetailPanelProps {
  star: Star | null;
  palaceName?: string;
  onClose: () => void;
}

const STAR_DETAIL = STAR_DETAILS_VI;


const levelConfig = {
  major: { label: 'Chính tinh', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  lucky: { label: 'Cát tinh', color: 'text-sky-400 border-sky-500/30 bg-sky-500/10' },
  sha:   { label: 'Sát tinh', color: 'text-red-400 border-red-500/30 bg-red-500/10' },
  minor: { label: 'Tạp tinh', color: 'text-slate-400 border-slate-500/25 bg-slate-500/10' },
};

const siHuaColors: Record<string, string> = {
  '禄': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  '权': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  '科': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  '忌': 'text-red-400 bg-red-500/10 border-red-500/30',
};

export default function StarDetailPanel({ star, palaceName, onClose }: StarDetailPanelProps) {
  const desc = star ? STAR_DESCRIPTIONS[star.name] : null;
  const detail = star ? STAR_DETAIL[star.name] : null;
  const typeConfig = star ? levelConfig[star.type] : null;

  return (
    <AnimatePresence>
      {star && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.2 }}
          className="card-glass rounded-xl overflow-hidden"
        >
          {/* Thanh tiêu đề */}
          <div className="flex items-start justify-between gap-2 px-4 py-2.5" style={{ borderBottom: '1px solid var(--t-border)' }}>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 pt-1">
              <span className="text-xl leading-snug font-bold" style={{ color: 'var(--t-gold)' }}>{starLabel(star.name)}</span>
              {typeConfig && (
                <span className={`text-[12px] px-1.5 py-0.5 rounded-full border ${typeConfig.color}`}>
                  {typeConfig.label}
                </span>
              )}
              {star.siHua && (
                <span className={`text-[12px] px-1.5 py-0.5 rounded-full border font-medium ${siHuaColors[star.siHua] || ''}`}>
                  {`Hóa ${SIHUA_VI[star.siHua] ?? star.siHua}`}
                </span>
              )}
            </div>
            <button type="button" onClick={onClose} aria-label={UX_SITE.close} className="flex-shrink-0 -mr-1 w-10 h-10 flex items-center justify-center rounded-lg transition-colors text-2xl leading-none" style={{ color: 'var(--t-faint)' }}>×</button>
          </div>

          <div className="p-4 space-y-4 overflow-y-auto overscroll-contain max-h-[min(560px,70dvh)]">
            {/* Thông tin cơ bản */}
            {desc && (
              <div className="flex flex-wrap gap-1.5">
                {[
                  `Ngũ hành · ${localizeZiweiText(desc.element)}`,
                  `Tính chất · ${localizeZiweiText(desc.nature)}`,
                  ...(palaceName ? [`Vị trí · ${palaceLabel(palaceName)}`] : []),
                  ...(star.brightness ? [star.brightness === 'bright' ? 'Miếu vượng' : star.brightness === 'dim' ? 'Lạc hãm' : 'Bình hòa'] : []),
                ].map(tag => (
                  <div key={tag} className="text-[12px] px-2 py-1 rounded-full"
                    style={{
                      border: '1px solid var(--t-border)',
                      color: tag.includes('Miếu vượng') ? '#eab308' : tag.includes('Lạc hãm') ? '#ef4444' : 'var(--t-text2)',
                    }}>
                    {tag}
                  </div>
                ))}
              </div>
            )}

            {/* Từ khóa */}
            {desc && (
              <div>
                <div className="text-[12px] tracking-widest mb-1.5" style={{ color: 'var(--t-faint)' }}>{UI_T.starDetail.traits}</div>
                <div className="flex flex-wrap gap-1.5">
                  {desc.keywords.split('·').map(k => (
                    <span key={k} className="text-[13px] px-2 py-0.5 rounded-full"
                      style={{ color: 'var(--t-gold)', border: '1px solid rgba(212,168,67,0.2)', background: 'rgba(212,168,67,0.06)' }}>
                      {localizeZiweiText(k.trim())}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* {UI_T.starDetail.classical} */}
            {detail && (
              <div className="rounded-xl p-3" style={{ background: 'rgba(212,168,67,0.04)', border: '1px solid rgba(212,168,67,0.12)' }}>
                <div className="text-[12px] tracking-widest mb-1.5 flex items-center gap-1" style={{ color: 'var(--t-gold)', opacity: 0.7 }}>
                  {UI_T.starDetail.classical}
                </div>
                <p className="text-[14px] leading-relaxed italic" style={{ color: 'var(--t-gold)', opacity: 0.8 }}>{detail.classical}</p>
              </div>
            )}

            {/* Nghê sư luận giải */}
            {detail && (
              <>
                <div>
                  <div className="text-[12px] tracking-widest mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--t-faint)' }}>
                    <span className="w-3 h-px inline-block" style={{ background: 'var(--t-border-acc)' }} />
                    {UI_T.starDetail.niHaixia}
                    <span className="w-3 h-px inline-block" style={{ background: 'var(--t-border-acc)' }} />
                  </div>
                  <p className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)' }}>{detail.niHaixia}</p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {[
                    { label: UI_T.starDetail.career, value: detail.career, icon: '◈' },
                    { label: UI_T.starDetail.relationship, value: detail.relationship, icon: '♡' },
                    { label: UI_T.starDetail.wealth, value: detail.wealth, icon: '◆' },
                    { label: UI_T.starDetail.health, value: detail.health, icon: '☯' },
                  ].map(item => (
                    <div key={item.label} className="card-inner rounded-lg p-3">
                      <div className="text-[12px] mb-1 flex items-center gap-1" style={{ color: 'var(--t-faint)' }}>
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                      <p className="text-[14px] leading-relaxed" style={{ color: 'var(--t-text2)' }}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
                  <div className="text-[13px] leading-snug p-2.5 rounded-lg" style={{ border: '1px solid rgba(74,222,128,0.15)', background: 'rgba(74,222,128,0.05)' }}>
                    <div className="text-emerald-500 mb-0.5 font-medium">{UI_T.starDetail.bestPalace}</div>
                    <div className="text-emerald-500/70">{detail.bestPalace}</div>
                  </div>
                  <div className="text-[13px] leading-snug p-2.5 rounded-lg" style={{ border: '1px solid rgba(248,113,113,0.15)', background: 'rgba(248,113,113,0.05)' }}>
                    <div className="text-red-500 mb-0.5 font-medium">{UI_T.starDetail.worstPalace}</div>
                    <div className="text-red-500/70">{detail.worstPalace}</div>
                  </div>
                </div>
              </>
            )}

            {/* Giải thích phụ tinh / sát tinh */}
            {!detail && star.type !== 'major' && (
              <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)' }}>
                {star.type === 'lucky' && (LUCKY_STAR_TEXT_VI[star.name] ?? null)}
                {star.type === 'sha' && (SHA_STAR_TEXT_VI[star.name] ?? null)}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
