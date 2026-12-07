'use client';
import { motion } from 'framer-motion';
import { STEMS, SI_HUA_TABLE } from '@/lib/ziwei/constants';
import type { ZiweiChart } from '@/lib/ziwei/types';
import { UX_SITE } from '@/lib/i18n/vi-ux-site';
import { VI, starShort, stemLabel, siHuaLabel } from '@/lib/i18n/vi';

export type TimeView = 'mingpan' | 'daxian' | 'liunian';

/** Vận hạn người dùng đang xem trên lá số; gửi kèm mọi yêu cầu AI (trường `focus` của /api/interpret). */
export interface TimeFocus {
  view: TimeView;
  year?: number;
}

/** Chuẩn hóa focus trước khi gửi: năm ngoài 1900–2100 hoặc không nguyên thì bỏ. */
export function toFocusPayload(focus: TimeFocus): TimeFocus {
  const { view, year } = focus;
  return typeof year === 'number' && Number.isInteger(year) && year >= 1900 && year <= 2100
    ? { view, year }
    : { view };
}

interface TimeNavProps {
  chart: ZiweiChart;
  view: TimeView;
  liunianYear: number;
  onViewChange: (view: TimeView) => void;
  onYearChange: (year: number) => void;
}

/** Tính chỉ số thiên can (0-9) từ năm */
export function getYearStemIndex(year: number): number {
  return ((year - 4) % 10 + 10) % 10;
}

/** Trả về bảng tứ hóa theo chỉ số thiên can: starName → SiHua */
export function buildSiHuaOverlay(stemIndex: number): Record<string, string> {
  const stars = SI_HUA_TABLE[stemIndex];
  if (!stars) return {};
  return {
    [stars[0]]: '禄',
    [stars[1]]: '权',
    [stars[2]]: '科',
    [stars[3]]: '忌',
  };
}

const SIHUA_COLORS: Record<string, string> = {
  '禄': 'var(--sh-lu-tx)',
  '权': 'var(--sh-quan-tx)',
  '科': 'var(--sh-ke-tx)',
  '忌': 'var(--sh-ji-tx)',
};

export default function TimeNav({
  chart,
  view,
  liunianYear,
  onViewChange,
  onYearChange,
}: TimeNavProps) {
  const currentDx = chart.daXians[chart.currentDaXianIndex];

  // Tính thông tin tứ hóa chồng hiện tại
  const getOverlayInfo = (): { stemName: string; overlay: Record<string, string> } | null => {
    if (view === 'mingpan') return null;

    if (view === 'daxian' && currentDx) {
      const dxPalace = chart.palaces.find(p => p.branch === currentDx.palaceBranch);
      if (!dxPalace) return null;
      const stemIndex = dxPalace.stem;
      return {
        stemName: STEMS[stemIndex],
        overlay: buildSiHuaOverlay(stemIndex),
      };
    }

    if (view === 'liunian') {
      const stemIndex = getYearStemIndex(liunianYear);
      return {
        stemName: STEMS[stemIndex],
        overlay: buildSiHuaOverlay(stemIndex),
      };
    }

    return null;
  };

  const overlayInfo = getOverlayInfo();

  return (
    <div className="mb-3">
      {/* Hàng tab */}
      <div
        className="flex flex-wrap sm:flex-nowrap items-stretch rounded-xl p-1 gap-1"
        style={{ background: 'var(--t-surface)', border: '1px solid var(--t-border)' }}
      >
        <TabButton
          active={view === 'mingpan'}
          onClick={() => onViewChange('mingpan')}
        >
          Bản mệnh
        </TabButton>

        <TabButton
          active={view === 'daxian'}
          onClick={() => onViewChange('daxian')}
        >
          {currentDx ? `Đại hạn ${currentDx.startAge}–${currentDx.endAge}` : 'Đại hạn'}
        </TabButton>

        {/* Lưu niên: kèm chuyển năm */}
        <div
          className="relative flex-1 basis-full sm:basis-0 flex items-center justify-center rounded-lg min-h-[40px] py-0.5 gap-1 transition-all duration-200"
          style={{
            background: view === 'liunian'
              ? 'rgba(212,168,67,0.12)'
              : 'transparent',
            border: view === 'liunian'
              ? '1px solid rgba(212,168,67,0.25)'
              : '1px solid transparent',
          }}
        >
          <button
            type="button"
            onClick={() => onViewChange('liunian')}
            className="text-[13px] sm:text-[12px] font-medium flex-1 self-stretch text-center whitespace-nowrap"
            style={{ color: view === 'liunian' ? 'var(--t-gold)' : 'var(--t-faint)' }}
          >
            Lưu niên
          </button>
          {/* Năm +/- */}
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              aria-label={UX_SITE.yearLabel(liunianYear - 1)}
              onClick={e => { e.stopPropagation(); onYearChange(liunianYear - 1); if (view !== 'liunian') onViewChange('liunian'); }}
              className="text-[18px] leading-none w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center rounded"
              style={{ color: 'var(--t-faint)' }}
            >
              ‹
            </button>
            <span
              className="text-[13px] sm:text-[12px] tabular-nums min-w-[40px] text-center cursor-pointer"
              style={{ color: view === 'liunian' ? 'var(--t-gold)' : 'var(--t-faint)' }}
              onClick={() => onViewChange('liunian')}
            >
              {liunianYear}
            </span>
            <button
              type="button"
              aria-label={UX_SITE.yearLabel(liunianYear + 1)}
              onClick={e => { e.stopPropagation(); onYearChange(liunianYear + 1); if (view !== 'liunian') onViewChange('liunian'); }}
              className="text-[18px] leading-none w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center rounded"
              style={{ color: 'var(--t-faint)' }}
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Dòng giải thích tứ hóa chồng */}
      {overlayInfo && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 mt-1.5 px-1 flex-wrap"
        >
          <span className="text-[12px] leading-snug" style={{ color: 'var(--t-faint)' }}>
            {view === 'daxian' ? VI.timeNav.daxian : `${liunianYear}`}·{stemLabel(overlayInfo.stemName, false)} tứ hóa:
          </span>
          {(['禄', '权', '科', '忌'] as const).map(sh => {
            const starName = Object.keys(overlayInfo.overlay).find(k => overlayInfo.overlay[k] === sh);
            if (!starName) return null;
            return (
              <span key={sh} className="text-[12px] leading-snug font-medium whitespace-nowrap" style={{ color: SIHUA_COLORS[sh] }}>
                {starShort(starName)} hóa {siHuaLabel(sh)}
              </span>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex-1 basis-[calc(50%-2px)] sm:basis-0 min-h-[40px] px-2 py-2 text-[13px] sm:text-[12px] font-medium rounded-lg transition-all duration-200 whitespace-nowrap"
      style={{
        background: active ? 'rgba(212,168,67,0.12)' : 'transparent',
        color: active ? 'var(--t-gold)' : 'var(--t-faint)',
        border: active ? '1px solid rgba(212,168,67,0.25)' : '1px solid transparent',
      }}
    >
      {children}
    </button>
  );
}
