'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';
import { VI } from '@/lib/i18n/vi';

export default function HomePage() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  const t = VI.home;

  return (
    <main
      className="min-h-screen min-h-[100dvh] flex flex-col items-center justify-center px-5 sm:px-6 py-20 relative overflow-hidden"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse at 50% 0%, #12203a 0%, #080c16 55%, #05070c 100%)'
          : 'radial-gradient(ellipse at 50% 0%, #fff8e8 0%, #f5efe0 55%, #efe6d2 100%)',
      }}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={isDark ? VI.theme.toLight : VI.theme.toDark}
        className="absolute top-3 right-3 sm:top-5 sm:right-5 min-h-[40px] min-w-[56px] text-[13px] px-4 py-1.5 rounded-full border"
        style={{
          borderColor: isDark ? 'rgba(212,168,67,0.3)' : 'rgba(140,100,20,0.35)',
          color: isDark ? 'rgba(212,180,100,0.85)' : 'rgba(110,72,8,0.8)',
          background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,252,242,0.85)',
        }}
      >
        {isDark ? VI.theme.dark : VI.theme.light}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="max-w-xl text-center"
      >
        <div
          className="text-[13px] tracking-[0.25em] sm:tracking-[0.35em] uppercase mb-4 leading-relaxed"
          style={{ color: isDark ? 'rgba(212,168,67,0.7)' : 'rgba(122,80,8,0.7)' }}
        >
          {t.brand}
        </div>
        <h1
          className="text-3xl sm:text-4xl font-semibold mb-4 leading-[1.3]"
          style={{ color: isDark ? '#f2f4f8' : '#2a1a00', textWrap: 'balance' }}
        >
          {t.headline}
        </h1>
        <p
          className="text-[15px] sm:text-base leading-relaxed mb-8 max-w-[34rem] mx-auto"
          style={{ color: isDark ? 'rgba(180,200,220,0.85)' : 'rgba(90,70,40,0.82)', textWrap: 'pretty' }}
        >
          {t.sub}
        </p>

        <Link
          href="/chart"
          className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center px-7 py-3.5 rounded-2xl text-sm font-semibold tracking-wide transition-transform hover:scale-[1.02]"
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(180,130,40,0.95), rgba(240,200,80,0.95))'
              : 'linear-gradient(135deg, #9a6210, #c88020)',
            color: isDark ? '#08080a' : '#fff8e8',
            boxShadow: isDark ? '0 8px 28px rgba(212,168,67,0.22)' : '0 8px 24px rgba(140,100,20,0.28)',
          }}
        >
          {t.cta}
        </Link>

        <p
          className="mt-8 text-[13px] leading-relaxed max-w-md mx-auto"
          style={{ color: isDark ? 'rgba(150,170,195,0.78)' : 'rgba(100,80,40,0.75)', textWrap: 'pretty' }}
        >
          {t.note}
        </p>
      </motion.div>
    </main>
  );
}
