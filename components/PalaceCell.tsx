'use client';
import { motion } from 'framer-motion';
import type { Palace, Star } from '@/lib/ziwei/types';
import clsx from 'clsx';
import { VI, palaceShort, siHuaLabel, starLabel, starShort, ganzhiLabel, brightnessVi, shierShenVi } from '@/lib/i18n/vi';

interface ShierShenDisplay {
  boshi: string;
  jiangQian: string;
  suiQian: string;
}

interface PalaceCellProps {
  palace: Palace;
  shierShen?: ShierShenDisplay;
  onClick?: () => void;
  onStarClick?: (star: Star) => void;
  isSelected?: boolean;
  isSanFang?: boolean;
  delay?: number;
  /** Tứ hóa chồng: tên sao → loại tứ hóa ('禄'/'权'/'科'/'忌') */
  overlayStarSiHua?: Record<string, string>;
  /** Nhãn chồng: năm (lưu niên) hoặc hạn (đại hạn) */
  overlayLabel?: string;
  /** Callback khi bấm badge tứ hóa chồng */
  onSiHuaClick?: (starName: string, siHua: string) => void;
}

const SIHUA_STYLES: Record<string, string> = {
  '禄': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  '权': 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  '科': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  '忌': 'text-red-400 bg-red-500/10 border-red-500/30',
};

const SiHuaBadge = ({
  siHua,
  overlay,
  label,
  onClick,
}: {
  siHua: string;
  overlay?: boolean;
  label?: string;
  onClick?: (e: React.MouseEvent) => void;
}) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center text-[10px] sm:text-[11px] px-1 rounded-full border leading-none py-0.5 font-bold ml-0.5 flex-shrink-0 whitespace-nowrap',
        SIHUA_STYLES[siHua],
        overlay && 'border-dashed opacity-80',
        onClick && 'cursor-pointer hover:opacity-100',
      )}
      onClick={onClick}
    >
      {overlay && label && <span className="mr-px opacity-70">{label}</span>}
      {siHuaLabel(siHua)}
    </span>
  );
};

export default function PalaceCell({
  palace, onClick, onStarClick, isSelected, isSanFang, delay = 0,
  overlayStarSiHua, overlayLabel, onSiHuaClick, shierShen,
}: PalaceCellProps) {
  const { branch, stem, name, stars, daXianAge, isCurrentDaXian, isMingGong, isShenGong } = palace;
  const ganzhi = ganzhiLabel(stem, branch);

  const majorStars = stars.filter(s => s.type === 'major');
  const luckyStars = stars.filter(s => s.type === 'lucky');
  const shaStars = stars.filter(s => s.type === 'sha');
  const minorStars = stars.filter(s => s.type === 'minor');

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      onClick={onClick}
      className="palace-cell relative flex flex-col p-2 cursor-pointer transition-all duration-200 h-full min-w-0 overflow-hidden"
      style={{
        minHeight: '110px',
        background: isCurrentDaXian
          ? 'rgba(147,51,234,0.08)'
          : isSelected
          ? 'rgba(37,99,235,0.18)'
          : isSanFang
          ? 'rgba(37,99,235,0.09)'
          : isMingGong
          ? 'rgba(212,168,67,0.04)'
          : 'var(--t-bg)',
        boxShadow: isCurrentDaXian
          ? 'inset 3px 0 0 rgba(147,51,234,0.5)'
          : isSelected
          ? 'inset 0 0 0 1.5px rgba(37,99,235,0.7)'
          : isSanFang
          ? 'inset 0 0 0 1px rgba(37,99,235,0.4)'
          : 'none',
      }}
    >
      {/* Hàng đầu: tên cung (trái) + tuổi đại hạn (phải); xuống dòng gọn khi ô hẹp */}
      <div className="palace-cell-head flex items-start justify-between gap-x-1 mb-0.5 min-w-0">
      <div className="palace-cell-name flex flex-wrap items-center gap-x-1 gap-y-0.5 min-w-0">
        <span className={clsx('text-[12px] font-semibold tracking-normal whitespace-nowrap leading-snug',
          isMingGong ? 'text-amber-500' : isShenGong ? 'text-sky-500' : ''
        )}
          style={!isMingGong && !isShenGong ? { color: 'var(--t-faint)' } : undefined}
        >
          {palaceShort(name)}
        </span>
        {isMingGong && palaceShort(name) !== VI.board.badgeMing && (
          <span className="text-[11px] text-amber-500/80 border border-amber-500/30 px-0.5 rounded leading-tight whitespace-nowrap">{VI.board.badgeMing}</span>
        )}
        {isShenGong && (
          <span className="text-[11px] text-sky-500/80 border border-sky-500/30 px-0.5 rounded leading-tight whitespace-nowrap">{VI.board.badgeShen}</span>
        )}
      </div>
      {daXianAge && (
        <div className={clsx(
          'palace-cell-age flex-shrink-0 text-[11px] sm:text-[12px] leading-snug tabular-nums whitespace-nowrap',
          isCurrentDaXian ? 'text-purple-400' : ''
        )}
          style={!isCurrentDaXian ? { color: 'var(--t-faint)', opacity: 0.8 } : undefined}
        >
          {daXianAge[0]}–{daXianAge[1]}
        </div>
      )}
      </div>

      {/* Can chi */}
      <div className="palace-cell-ganzhi text-[11px] sm:text-[12px] leading-snug mb-1 whitespace-nowrap overflow-hidden text-ellipsis" style={{ color: 'var(--t-faint)', opacity: 0.8 }}>{ganzhi}</div>

      {/* Chính tinh */}
      <div className="flex flex-col gap-1 flex-1">
        {majorStars.length === 0 && (
          <span className="text-[12px] italic" style={{ color: 'var(--t-faint)', opacity: 0.6 }}>{VI.board.emptyPalace}</span>
        )}
        {majorStars.map((star) => {
          const overlaySiHua = overlayStarSiHua?.[star.name];
          return (
            <div
              key={star.name}
              className="flex items-center gap-0.5 min-w-0"
              onClick={e => { e.stopPropagation(); onStarClick?.(star); }}
            >
              <span
                title={starLabel(star.name)}
                className={clsx(
                'text-[13px] sm:text-[14px] leading-snug font-bold tracking-normal cursor-pointer hover:brightness-125 transition-all min-w-0 break-words',
                star.brightness === 'bright' ? 'text-amber-300' : star.brightness === 'dim' ? 'text-amber-700/80' : 'text-amber-500',
              )}>
                {starShort(star.name)}
                <span aria-hidden="true" className="hidden md:inline lg:hidden xl:inline text-[11px] font-normal opacity-60 whitespace-nowrap"> ({star.name})</span>
                <span className="sr-only">{star.name}</span>
              </span>
              {star.siHua && <SiHuaBadge siHua={star.siHua} />}
              {overlaySiHua && (
                <SiHuaBadge
                  siHua={overlaySiHua}
                  overlay
                  label={overlayLabel}
                  onClick={e => {
                    e.stopPropagation();
                    onSiHuaClick?.(star.name, overlaySiHua);
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Cát tinh */}
      {luckyStars.length > 0 && (
        <div className="flex flex-wrap gap-x-1 mt-0.5">
          {luckyStars.map(s => {
            const overlaySiHua = overlayStarSiHua?.[s.name];
            return (
              <span key={s.name} className="inline-flex items-center text-[11px] sm:text-[12px] text-sky-500/70 leading-tight max-w-full">
                <span className="break-words">{starShort(s.name)}<span className="sr-only">{s.name}</span></span>
                {s.siHua && <SiHuaBadge siHua={s.siHua} />}
                {overlaySiHua && (
                  <SiHuaBadge
                    siHua={overlaySiHua}
                    overlay
                    label={overlayLabel}
                    onClick={e => {
                      e.stopPropagation();
                      onSiHuaClick?.(s.name, overlaySiHua);
                    }}
                  />
                )}
              </span>
            );
          })}
        </div>
      )}

      {/* Sát tinh */}
      {shaStars.length > 0 && (
        <div className="flex flex-wrap gap-x-1">
          {shaStars.map(s => (
            <span key={s.name} className="text-[11px] sm:text-[12px] text-red-500/60 leading-tight max-w-full break-words">
              {starShort(s.name)}<span className="sr-only">{s.name}</span>{s.siHua && <SiHuaBadge siHua={s.siHua} />}
            </span>
          ))}
        </div>
      )}

      {/* Tạp diệu */}
      {minorStars.length > 0 && (
        <div className="palace-minor-stars flex flex-wrap gap-x-1 gap-y-0.5 mt-0.5">
          {minorStars.map(s => (
            <span key={s.name} className="text-[11px] leading-tight break-words" style={{ color: 'var(--t-faint)', opacity: 0.75 }}>
              {starShort(s.name)}
              <span className="sr-only">{s.name}{s.brightnessRaw ? `[${s.brightnessRaw}]` : ''}</span>
              {s.brightnessRaw ? `[${brightnessVi(s.brightnessRaw)}]` : ''}
              {s.siHua && <SiHuaBadge siHua={s.siHua} />}
            </span>
          ))}
        </div>
      )}

      {/* Cột dọc góc dưới trái cung: Bác sĩ, Tướng tiền, Tuế tiền; ba nhóm dữ liệu do ChartBoard tính theo chế độ xem hiện tại. */}
      {shierShen && (
        <div
          className="palace-shier-shen flex flex-col items-start mt-1 pt-0.5 text-[11px] leading-tight min-w-0"
          style={{ borderTop: '1px dashed var(--t-border)', color: 'var(--t-faint)' }}
        >
          <span className="text-violet-500/70 break-words">{shierShenVi(shierShen.boshi)}</span>
          <span className="break-words">{shierShenVi(shierShen.jiangQian)}</span>
          <span className="break-words">{shierShenVi(shierShen.suiQian)}</span>
          <span className="sr-only">
            <span data-shier-shen="boshi">{shierShen.boshi}</span>
            <span data-shier-shen="jiangQian">{shierShen.jiangQian}</span>
            <span data-shier-shen="suiQian">{shierShen.suiQian}</span>
          </span>
        </div>
      )}

    </motion.div>
  );
}
