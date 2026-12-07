'use client';
import { UI_T } from '@/lib/i18n/vi-ui-t';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Phiên bản thông báo: muốn hiện thông báo mới thì đổi ở đây (key cũ vô hiệu, bản mới hiện lại một lần)
const ANNOUNCEMENT_VERSION = '2026-05-01';
const STORAGE_KEY = `announcement_seen_${ANNOUNCEMENT_VERSION}`;

export default function AnnouncementModal() {
  // Mặc định đóng; useEffect phía client kiểm tra localStorage rồi quyết định có mở hay không.
  // Chưa xem → phủ lên trang chủ ngay; đã xem → không hiện lại.
  const [open, setOpen] = useState(false);
  const [decided, setDecided] = useState(false); // cờ đã hydrate xong

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const seen = localStorage.getItem(STORAGE_KEY);
      if (!seen) setOpen(true);
    } catch { /* localStorage có thể bị chặn, bỏ qua */ }
    setDecided(true);
  }, []);

  // Khóa cuộn body khi thông báo mở để trang chủ phía sau không cuộn được
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  const close = () => {
    setOpen(false);
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* skip */ }
  };

  if (!decided) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          // Không đóng khi bấm ra ngoài: người dùng phải bấm nút xác nhận mới vào trang chủ
          role="dialog"
          aria-modal="true"
          aria-labelledby="announcement-title"
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(20,12,2,0.88)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '12px',
          }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(180deg, #fefcf6 0%, #faf3e3 100%)',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '640px',
              maxHeight: 'min(calc(100dvh - 24px), 760px)',
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(60,30,10,0.4), 0 4px 16px rgba(60,30,10,0.2)',
              border: '1px solid rgba(184,146,42,0.25)',
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'var(--font), "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
            }}
          >
            {/* Phần đầu + nút đóng */}
            <div style={{
              padding: '18px 56px 12px 20px',
              borderBottom: '1px solid rgba(184,146,42,0.15)',
              background: 'linear-gradient(180deg, rgba(184,146,42,0.08) 0%, transparent 100%)',
              flexShrink: 0,
              position: 'relative',
            }}>
              <div style={{ fontSize: '12px', letterSpacing: '0.25em', color: '#8b6a14', opacity: 0.85, marginBottom: '6px' }}>
                A LETTER TO USERS
              </div>
              <h2 id="announcement-title" style={{ fontSize: '19px', fontWeight: 700, color: '#3d2f10', letterSpacing: '0.02em', lineHeight: 1.4, margin: 0, textWrap: 'balance' }}>
                {UI_T.announcement.heading}
              </h2>
              <button
                onClick={close}
                aria-label={UI_T.announcement.close}
                style={{
                  position: 'absolute', top: '8px', right: '8px',
                  width: '40px', height: '40px',
                  background: 'rgba(184,146,42,0.08)',
                  border: '1px solid rgba(184,146,42,0.2)',
                  borderRadius: '50%',
                  color: '#7a5e2a', fontSize: '20px',
                  cursor: 'pointer', lineHeight: 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >×</button>
            </div>

            {/* Banner miễn phí có thời hạn (thông tin quan trọng nhất, đặt trên cùng) */}
            <div style={{
              margin: '12px 16px 0',
              padding: '12px 16px',
              background: 'linear-gradient(135deg, #fff5e3 0%, #ffe1c0 100%)',
              border: '1.5px dashed rgba(232,132,62,0.5)',
              borderRadius: '12px',
              flexShrink: 0,
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '12px', letterSpacing: '0.12em', color: '#b0481f', marginBottom: '4px', fontWeight: 600, lineHeight: 1.5 }}>
                {UI_T.announcement.limited}
              </div>
              <div style={{ fontSize: '14px', color: '#8b3a1a', fontWeight: 600, lineHeight: 1.6 }}>
                <span style={{ fontSize: '16px', color: '#c45a2d', fontWeight: 700 }}>{UI_T.announcement.freeRange}</span>
                <br />
                {UI_T.announcement.freeBody}
              </div>
            </div>

            {/* Nội dung (cuộn trong khung) */}
            <div style={{
              padding: '16px 20px 20px',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              fontSize: '14px',
              lineHeight: 1.85,
              color: '#5a4a30',
              flex: 1,
            }}>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p1}
              </p>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p2}
              </p>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p3}
              </p>
              <p style={{
                margin: '0 0 12px',
                padding: '10px 14px',
                background: 'rgba(184,146,42,0.07)',
                borderLeft: '3px solid rgba(184,146,42,0.45)',
                borderRadius: '0 8px 8px 0',
                fontStyle: 'italic',
                color: '#7a5e2a',
              }}>
                {UI_T.announcement.p4}
              </p>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p5}
              </p>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p6}
              </p>
              <p style={{ margin: '0 0 12px' }}>
                {UI_T.announcement.p7Before}<strong style={{ color: '#c45a2d' }}>{UI_T.announcement.p7Strong}</strong>
              </p>
              <p style={{ margin: '0 0 16px', color: '#3d2f10', fontWeight: 500 }}>
                {UI_T.announcement.p8}
              </p>
              <p style={{ margin: 0, textAlign: 'right', fontSize: '13px', color: '#7a5e2a' }}>
                {UI_T.announcement.thanks}
              </p>
            </div>

            {/* Nút dưới cùng */}
            <div style={{
              padding: '12px 16px',
              borderTop: '1px solid rgba(184,146,42,0.15)',
              background: 'rgba(184,146,42,0.04)',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '10px',
              flexShrink: 0,
            }}>
              <button
                type="button"
                onClick={close}
                className="announce-ok"
                style={{
                  padding: '10px 24px',
                  minHeight: '44px',
                  background: 'linear-gradient(135deg, #b8922a 0%, #9a7a20 100%)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '14px',
                  letterSpacing: '0.04em',
                  fontWeight: 500,
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(184,146,42,0.3)',
                }}
              >
                {UI_T.announcement.ok}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
