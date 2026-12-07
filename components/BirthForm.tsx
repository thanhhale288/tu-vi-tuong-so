'use client';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { BirthInfo } from '@/lib/ziwei/types';
import { SHICHEN, BRANCHES } from '@/lib/ziwei/constants';
import { useTheme } from '@/components/ThemeProvider';
import { VN_PROVINCES, VN_STANDARD_MERIDIAN, VN_UTC_OFFSET_MINUTES } from '@/lib/ziwei/vn-cities';
import { formToBirthInfo, formToTrueSolarTime } from '@/lib/ziwei/share';
import { VI, BRANCH_VI, branchLabel } from '@/lib/i18n/vi';

export interface BirthFormState {
  name: string;
  year: string;
  month: string;
  day: string;
  clockHour: string;
  clockMinute: string;
  unknownTime: boolean;
  province: string;
  city: string;
  longitude: number;
  gender: 'male' | 'female';
  /** Mặc định UTC+7 (VN). Giữ để tương thích công thức giờ MT thật. */
  utcOffsetMinutes?: number;
}

interface BirthFormProps {
  onSubmit: (info: BirthInfo) => void;
  loading?: boolean;
  initialData?: Partial<BirthFormState>;
  onFormSave?: (data: BirthFormState) => void;
  /** Ẩn nút xếp đĩa (hợp đĩa do parent trigger) */
  hideSubmit?: boolean;
}

function isValidDate(y: number, m: number, d: number): boolean {
  if (!y || !m || !d) return false;
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export default function BirthForm({ onSubmit, loading, initialData, onFormSave, hideSubmit }: BirthFormProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const t = VI.form;

  const [form, setForm] = useState<BirthFormState>({
    name: initialData?.name ?? '',
    year: initialData?.year ?? '',
    month: initialData?.month ?? '',
    day: initialData?.day ?? '',
    clockHour: initialData?.clockHour ?? '8',
    clockMinute: initialData?.clockMinute ?? '0',
    unknownTime: initialData?.unknownTime ?? false,
    province: initialData?.province ?? '',
    city: initialData?.city ?? '',
    longitude: initialData?.longitude ?? VN_STANDARD_MERIDIAN,
    gender: initialData?.gender ?? 'male',
    utcOffsetMinutes: initialData?.utcOffsetMinutes ?? VN_UTC_OFFSET_MINUTES,
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    onFormSave?.({ ...form });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const cityList = useMemo(() => {
    const prov = VN_PROVINCES.find(p => p.name === form.province);
    return prov ? prov.cities : [];
  }, [form.province]);

  const solarTime = formToTrueSolarTime(form);
  const branch = form.unknownTime ? 0 : solarTime.branch;
  const offsetMin = Math.round(solarTime.totalCorrectionMinutes);
  const shichenInfo = SHICHEN[branch];
  const branchName = BRANCH_VI[branch] ?? BRANCHES[branch];

  const y = parseInt(form.year) || 0;
  const m = parseInt(form.month) || 0;
  const d = parseInt(form.day) || 0;

  const errors = {
    year: !form.year ? t.errYearRequired
      : y < 1900 || y > 2026 ? t.errYearRange
      : '',
    month: !form.month ? t.errMonthRequired : '',
    day: !form.day ? t.errDayRequired
      : form.year && form.month && !isValidDate(y, m, d) ? t.errInvalidDay(m, d)
      : '',
  };
  const hasError = Object.values(errors).some(Boolean);

  const steps = [
    !!form.year && !!form.month && !!form.day && !errors.year && !errors.month && !errors.day,
    !!form.province && !!form.city,
    form.unknownTime || (!!form.clockHour && !!form.clockMinute),
    true,
  ];

  const showSummary = steps[0] && steps[2] && !hasError;
  const summaryText = showSummary
    ? [
        t.summaryDate(y, m, d),
        form.city || (form.province ? form.province : ''),
        form.unknownTime ? t.unknownHour : t.hourBranch(branchName),
        form.gender === 'male' ? 'Nam' : 'Nữ',
      ].filter(Boolean).join(' · ')
    : '';

  const handleProvince = (prov: string) => {
    const provData = VN_PROVINCES.find(p => p.name === prov);
    const firstCity = provData?.cities[0];
    setForm({
      ...form,
      province: prov,
      city: firstCity?.name || '',
      longitude: firstCity?.longitude ?? VN_STANDARD_MERIDIAN,
      utcOffsetMinutes: VN_UTC_OFFSET_MINUTES,
    });
  };

  const handleCity = (cityName: string) => {
    const prov = VN_PROVINCES.find(p => p.name === form.province);
    const cityData = prov?.cities.find(c => c.name === cityName);
    setForm({ ...form, city: cityName, longitude: cityData?.longitude ?? VN_STANDARD_MERIDIAN });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ year: true, month: true, day: true });
    if (hasError) {
      // Đưa focus tới trường lỗi đầu tiên để lỗi hiện ngay cạnh trường
      const id = errors.year ? 'bf-year' : errors.month ? 'bf-month' : 'bf-day';
      document.getElementById(id)?.focus();
      return;
    }
    onFormSave?.({ ...form });
    onSubmit(formToBirthInfo(form));
  };

  const bg = isDark ? 'rgba(8,16,40,0.85)' : 'rgba(255,255,255,0.92)';
  const border = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(200,160,60,0.2)';
  const labelClr = isDark ? 'rgba(180,200,225,0.9)' : 'rgba(110,70,10,0.82)';
  const inputBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,252,240,0.8)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(200,160,60,0.25)';
  const inputClr = isDark ? '#e8eef8' : '#2a1a00';
  const focusBorder = isDark ? 'rgba(212,168,67,0.5)' : 'rgba(180,120,20,0.5)';
  const errorClr = isDark ? '#f87171' : '#dc2626';
  const panelBg = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,250,235,0.7)';
  const panelBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(200,160,60,0.2)';
  const goldText = isDark ? '#d4a843' : '#7a5008';
  const summaryBg = isDark ? 'rgba(37,99,235,0.12)' : 'rgba(37,99,235,0.07)';
  const summaryBorder = isDark ? 'rgba(37,99,235,0.35)' : 'rgba(37,99,235,0.25)';
  const summaryClr = isDark ? 'rgba(147,197,253,0.9)' : 'rgba(37,99,235,0.85)';

  const inputStyle = {
    background: inputBg,
    border: `1px solid ${inputBorder}`,
    color: inputClr,
    borderRadius: '14px',
    padding: '10px 12px',
    minHeight: '44px',
    fontSize: '16px',
    lineHeight: 1.4,
    width: '100%',
    transition: 'border-color 0.2s',
    minWidth: 0,
  } as React.CSSProperties;

  const errorInputStyle = { ...inputStyle, borderColor: errorClr };

  function FieldError({ msg }: { msg: string }) {
    return (
      <AnimatePresence>
        {msg && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.18 }}
            role="alert"
            style={{ color: errorClr, fontSize: '13px', lineHeight: 1.45, marginTop: '4px' }}
          >
            ✕ {msg}
          </motion.p>
        )}
      </AnimatePresence>
    );
  }

  const showErr = (field: string) => touched[field] || submitAttempted;

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ background: bg, border: `1px solid ${border}`, borderRadius: '24px', padding: '20px 16px', backdropFilter: 'blur(20px)' }} className="sm:!p-7"
    >
      <h3 style={{ color: goldText, fontSize: '13px', lineHeight: 1.5, letterSpacing: '0.1em', textAlign: 'center', marginBottom: '20px', fontWeight: 500 }}>
        {t.heading}
      </h3>

      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
        {steps.map((done, i) => (
          <motion.div
            key={i}
            animate={{ background: done ? (isDark ? '#d4a843' : '#b07820') : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(200,160,60,0.15)') }}
            transition={{ duration: 0.3 }}
            style={{ flex: 1, height: '2px', borderRadius: '2px' }}
          />
        ))}
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="bf-name" style={{ display: 'block', fontSize: '13px', lineHeight: 1.5, color: labelClr, marginBottom: '6px' }}>{t.name}</label>
        <input
          id="bf-name"
          type="text"
          autoComplete="off"
          placeholder={t.namePlaceholder}
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = focusBorder; }}
          onBlur={e => { e.target.style.borderColor = inputBorder; }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="bf-year" style={{ display: 'block', fontSize: '13px', lineHeight: 1.5, color: labelClr, marginBottom: '6px' }}>{t.birthDate}</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr)', gap: '8px', alignItems: 'start' }}>
          <div>
            <select
              id="bf-year"
              aria-label={t.year}
              aria-invalid={!!(showErr('year') && errors.year)}
              value={form.year}
              onChange={e => { setForm({ ...form, year: e.target.value }); setTouched(prev => ({ ...prev, year: true })); }}
              style={showErr('year') && errors.year ? errorInputStyle : inputStyle}
              required
            >
              <option value="">{t.year}</option>
              {Array.from({ length: 127 }, (_, i) => 2026 - i).map(yr => (
                <option key={yr} value={String(yr)}>{yr}</option>
              ))}
            </select>
            <FieldError msg={showErr('year') ? errors.year : ''} />
          </div>
          <div>
            <select
              id="bf-month"
              aria-label={t.month}
              aria-invalid={!!(showErr('month') && errors.month)}
              value={form.month}
              onChange={e => { setForm({ ...form, month: e.target.value }); setTouched(prev => ({ ...prev, month: true })); }}
              style={showErr('month') && errors.month ? errorInputStyle : inputStyle}
              required
            >
              <option value="">{t.month}</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(mo => (
                <option key={mo} value={String(mo)}>{t.monthOpt(mo)}</option>
              ))}
            </select>
            <FieldError msg={showErr('month') ? errors.month : ''} />
          </div>
          <div>
            <select
              id="bf-day"
              aria-label={t.day}
              aria-invalid={!!(showErr('day') && errors.day)}
              value={form.day}
              onChange={e => { setForm({ ...form, day: e.target.value }); setTouched(prev => ({ ...prev, day: true })); }}
              style={showErr('day') && errors.day ? errorInputStyle : inputStyle}
              required
            >
              <option value="">{t.day}</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map(dy => (
                <option key={dy} value={String(dy)}>{t.dayOpt(dy)}</option>
              ))}
            </select>
            <FieldError msg={showErr('day') ? errors.day : ''} />
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="bf-province" style={{ display: 'block', fontSize: '13px', lineHeight: 1.5, color: labelClr, marginBottom: '6px' }}>{t.location}</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '8px' }}>
          <select
            id="bf-province"
            aria-label={t.province}
            value={form.province}
            onChange={e => handleProvince(e.target.value)}
            style={inputStyle}
            onFocus={e => { e.target.style.borderColor = focusBorder; }}
            onBlur={e => { e.target.style.borderColor = inputBorder; }}
          >
            <option value="">{t.province}</option>
            {VN_PROVINCES.map(p => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
          <select
            id="bf-city"
            aria-label={t.city}
            value={form.city}
            onChange={e => handleCity(e.target.value)}
            disabled={!form.province}
            style={{ ...inputStyle, opacity: form.province ? 1 : 0.45 }}
            onFocus={e => { e.target.style.borderColor = focusBorder; }}
            onBlur={e => { e.target.style.borderColor = inputBorder; }}
          >
            <option value="">{form.province ? t.city : t.cityFirst}</option>
            {cityList.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <AnimatePresence mode="wait">
          {form.province ? (
            <motion.p
              key="location-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontSize: '13px', lineHeight: 1.5, color: isDark ? 'rgba(180,210,235,0.85)' : 'rgba(100,70,10,0.72)', marginTop: '6px' }}
            >
              {t.lonLine(form.city || t.pickCity, form.longitude, offsetMin)}
            </motion.p>
          ) : (
            <motion.p
              key="location-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontSize: '13px', lineHeight: 1.5, color: isDark ? 'rgba(165,185,210,0.82)' : 'rgba(110,75,10,0.7)', marginTop: '6px' }}
            >
              {t.locationHint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="bf-hour" style={{ display: 'block', fontSize: '13px', lineHeight: 1.5, color: labelClr, marginBottom: '6px' }}>{t.birthTime}</label>
        <div style={{ borderRadius: '14px', padding: '12px', background: panelBg, border: `1px solid ${panelBorder}`, opacity: form.unknownTime ? 0.45 : 1, pointerEvents: form.unknownTime ? 'none' : 'auto', transition: 'opacity 0.2s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '8px', marginBottom: '8px' }}>
            <select
              id="bf-hour"
              aria-label={t.birthTime}
              value={form.clockHour}
              onChange={e => setForm({ ...form, clockHour: e.target.value })}
              style={inputStyle}
            >
              {Array.from({ length: 24 }, (_, i) => i).map(h => (
                <option key={h} value={String(h)}>{t.hourOpt(h)}</option>
              ))}
            </select>
            <select
              id="bf-minute"
              aria-label={t.minuteOpt(0).replace(/^\d+\s*/, '')}
              value={form.clockMinute}
              onChange={e => setForm({ ...form, clockMinute: e.target.value })}
              style={inputStyle}
            >
              {Array.from({ length: 60 }, (_, i) => i).map(min => (
                <option key={min} value={String(min)}>{t.minuteOpt(min)}</option>
              ))}
            </select>
          </div>
          <div style={{ textAlign: 'center', padding: '4px 0', lineHeight: 1.6 }}>
            <span style={{ fontSize: '13px', color: isDark ? 'rgba(170,195,220,0.85)' : 'rgba(110,75,10,0.7)' }}>{t.trueSolar} </span>
            <span style={{ fontSize: '15px', color: goldText, fontWeight: 600, letterSpacing: '0.08em' }}>
              {branchLabel(branch)}
            </span>
            {shichenInfo && (
              <span style={{ fontSize: '13px', color: isDark ? 'rgba(170,195,220,0.85)' : 'rgba(110,75,10,0.7)', marginLeft: '4px', whiteSpace: 'nowrap' }}>
                （{shichenInfo.range}）
              </span>
            )}
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px', minHeight: '44px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={form.unknownTime}
            onChange={e => setForm({ ...form, unknownTime: e.target.checked })}
            style={{ width: '18px', height: '18px', flexShrink: 0, borderRadius: '4px', cursor: 'pointer', accentColor: isDark ? '#d4a843' : '#9a6210' }}
          />
          <span style={{ fontSize: '13px', lineHeight: 1.5, color: isDark ? 'rgba(165,185,210,0.85)' : 'rgba(110,75,10,0.75)' }}>
            {t.unknownTime}
          </span>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div id="bf-gender-label" style={{ display: 'block', fontSize: '13px', lineHeight: 1.5, color: labelClr, marginBottom: '6px' }}>{t.gender}</div>
        <div role="group" aria-labelledby="bf-gender-label" style={{ display: 'flex', gap: '10px' }}>
          {(['male', 'female'] as const).map(g => {
            const active = form.gender === g;
            const isMale = g === 'male';
            const accent = isMale ? '37,99,235' : '225,29,72';
            return (
              <motion.button
                key={g}
                type="button"
                onClick={() => setForm({ ...form, gender: g })}
                aria-pressed={active}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1,
                  padding: '11px',
                  minHeight: '44px',
                  borderRadius: '14px',
                  fontSize: '15px',
                  fontWeight: 500,
                  border: `1px solid ${active ? `rgba(${accent},0.6)` : inputBorder}`,
                  background: active ? `rgba(${accent},0.08)` : inputBg,
                  color: active ? `rgba(${accent},0.9)` : (isDark ? 'rgba(190,205,225,0.8)' : 'rgba(100,80,40,0.75)'),
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                }}
              >
                {isMale ? t.male : t.female}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto', marginBottom: 12 }}
            exit={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div style={{
              background: summaryBg,
              border: `1px solid ${summaryBorder}`,
              borderRadius: '12px',
              padding: '9px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <span style={{ fontSize: '12px', color: summaryClr }}>✓</span>
              <span style={{ fontSize: '13px', lineHeight: 1.5, color: summaryClr, letterSpacing: '0.01em', flex: 1, minWidth: 0 }}>
                {summaryText}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!hideSubmit && <motion.button
        type="submit"
        disabled={loading}
        whileHover={loading ? {} : { scale: 1.01 }}
        whileTap={loading ? {} : { scale: 0.98 }}
        style={{
          width: '100%',
          padding: '14px',
          minHeight: '50px',
          borderRadius: '16px',
          fontSize: '15px',
          fontWeight: 600,
          letterSpacing: '0.03em',
          border: 'none',
          cursor: loading ? 'not-allowed' : 'pointer',
          background: loading
            ? (isDark ? 'rgba(212,168,67,0.15)' : 'rgba(180,120,20,0.15)')
            : (isDark
              ? 'linear-gradient(135deg, rgba(180,130,40,0.9), rgba(240,200,80,0.9))'
              : 'linear-gradient(135deg, #9a6210, #c88020)'),
          color: loading ? (isDark ? 'rgba(212,168,67,0.4)' : 'rgba(120,80,10,0.4)') : (isDark ? '#08080a' : '#fff8e8'),
          boxShadow: loading ? 'none' : (isDark ? '0 4px 20px rgba(212,168,67,0.2)' : '0 4px 16px rgba(140,100,20,0.25)'),
          transition: 'all 0.2s',
        }}
      >
        {loading ? (
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              style={{ display: 'inline-block', width: '12px', height: '12px', border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%' }}
            />
            {t.loading}
          </span>
        ) : t.submit}
      </motion.button>}
    </motion.form>
  );
}
