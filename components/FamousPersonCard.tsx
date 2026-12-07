'use client';
import { motion } from 'framer-motion';
import type { FamousPerson } from '@/lib/ziwei/famous';
import { famousCategoryLabel, famousDisplay } from '@/lib/i18n/vi-famous';
import { UI_T } from '@/lib/i18n/vi-ui-t';

const CATEGORY_COLORS: Record<string, string> = {
  商业: '#4ade80',
  文艺: '#c084fc',
  科技: '#60a5fa',
  体育: '#fb923c',
  历史: '#facc15',
};

export default function FamousPersonCard({ person }: { person: FamousPerson }) {
  const catColor = CATEGORY_COLORS[person.category] ?? '#d4a843';
  const display = famousDisplay(person);
  const t = UI_T.famous;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="card-glass rounded-xl p-4 mb-4"
      style={{
        border: `1px solid ${catColor}40`,
        background: `linear-gradient(135deg, ${catColor}06, transparent 60%)`,
      }}
    >
      <div className="text-[12px] tracking-widest mb-3 flex flex-wrap items-center gap-x-2 gap-y-1" style={{ color: 'var(--t-faint)' }}>
        <span style={{ color: catColor, opacity: 0.9, fontSize: '12px' }}>★</span>
        {t.title}
        <span className="text-[12px] leading-snug px-2 py-0.5 rounded-full ml-auto"
          style={{ color: catColor, background: catColor + '18', border: `1px solid ${catColor}40` }}>
          {famousCategoryLabel(person.category)}
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-base leading-snug font-semibold" style={{ color: 'var(--t-text)', letterSpacing: '0.01em' }}>
            {display.name}
            {person.name !== display.name && (
              <span className="text-[12px] font-normal ml-2" style={{ color: 'var(--t-faint)' }}>
                ({person.name})
              </span>
            )}
          </span>
          <span className="text-[13px]" style={{ color: 'var(--t-faint)' }}>
            {t.yearGender(person.year, person.gender === 'male')}
          </span>
        </div>

        <div className="text-[14px] sm:text-[13px] leading-relaxed" style={{ color: 'var(--t-text2)', opacity: 0.9 }}>
          {display.description}
        </div>

        <div className="text-[14px] leading-relaxed px-3 py-2.5 rounded-md"
          style={{
            color: 'var(--t-text2)',
            background: catColor + '0c',
            border: `1px solid ${catColor}25`,
          }}>
          <span style={{ color: catColor, fontWeight: 600, marginRight: '4px' }}>{t.highlight}</span>
          {display.notable}
        </div>

        <div className="text-[12px] mt-2" style={{ color: 'var(--t-faint)', opacity: 0.75, lineHeight: 1.5 }}>
          {t.disclaimer}
        </div>
      </div>
    </motion.div>
  );
}
