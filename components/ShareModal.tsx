'use client';
import { UI_T } from '@/lib/i18n/vi-ui-t';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ZiweiChart } from '@/lib/ziwei/types';
import { UX_SITE } from '@/lib/i18n/vi-ux-site';
import ShareCardCanvas, { captureShareCard, downloadDataURL } from './ShareCardCanvas';

/** Bề rộng thẻ chia sẻ (px) — khớp ShareCardCanvas */
const CARD_W = 680;

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  chart: ZiweiChart | null;
  birth: { year: string; month: string; day: string; hour: string; minute: string; gender: 'male' | 'female'; city?: string };
  highlight?: string;
}

export default function ShareModal({ open, onClose, shareUrl, chart, birth, highlight }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  // Thu nhỏ bản xem trước vừa màn hẹp; khi chụp ảnh thì trả về tỉ lệ 1 để ảnh đúng 680x420
  const [previewScale, setPreviewScale] = useState(1);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const fit = () => setPreviewScale(Math.min(1, Math.max(0.3, (window.innerWidth - 24 - 32) / CARD_W)));
    fit();
    window.addEventListener('resize', fit);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCloseRef.current(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement('input');
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadImage = async () => {
    setDownloading(true);
    const prevScale = previewScale;
    try {
      setPreviewScale(1);
      await new Promise<void>(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      const dataURL = await captureShareCard();
      if (!dataURL) {
        alert(UI_T.shareModal.genFail);
        return;
      }
      downloadDataURL(dataURL, `${UI_T.shareModal.filePrefix}_${Date.now()}.png`);
    } finally {
      setPreviewScale(prevScale);
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={UI_T.shareModal.title}
          style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={e => e.stopPropagation()}
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'white',
              maxWidth: '680px',
              width: '100%',
              maxHeight: 'calc(100dvh - 24px)',
              overscrollBehavior: 'contain',
              overflowY: 'auto',
              boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
            }}
          >
            {/* Tiêu đề (dính đầu modal khi cuộn) */}
            <div style={{
              position: 'sticky', top: 0, zIndex: 2, background: 'white',
              padding: '8px 8px 8px 18px',
              borderBottom: '1px solid rgba(184,146,42,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#3d2f10', letterSpacing: '0.06em', lineHeight: 1.4 }}>
                {UI_T.shareModal.title}
              </div>
              <button type="button" onClick={onClose} aria-label={UX_SITE.close}
                style={{
                  width: '40px', height: '40px', borderRadius: '50%', border: 'none', flexShrink: 0,
                  background: 'rgba(0,0,0,0.05)', color: '#666', fontSize: '22px',
                  cursor: 'pointer', lineHeight: 1,
                }}
              >×</button>
            </div>

            {/* Xem trước thẻ (render thật, thu nhỏ theo bề rộng màn hình) */}
            <div style={{ padding: '16px', background: '#fbf6e8', display: 'flex', justifyContent: 'center', overflow: 'hidden' }}>
              {chart && (
                <div style={{ zoom: previewScale, flexShrink: 0 }}>
                  <ShareCardCanvas chart={chart} birth={birth} highlight={highlight} />
                </div>
              )}
            </div>

            <div style={{ padding: '10px 20px 12px', textAlign: 'center', fontSize: '12px', lineHeight: 1.5, color: '#8a7d5e', letterSpacing: '0.02em' }}>
              {UI_T.shareModal.platforms}
            </div>

            {/* Khu thao tác */}
            <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button onClick={downloadImage} disabled={downloading}
                style={{
                  padding: '14px', minHeight: '48px', borderRadius: '10px', border: 'none',
                  background: 'linear-gradient(135deg, #d4a948 0%, #b8922a 100%)',
                  color: 'white', fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em',
                  cursor: downloading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 4px 12px rgba(184,146,42,0.3)',
                  opacity: downloading ? 0.7 : 1,
                }}
              >
                {downloading ? UI_T.shareModal.downloading : UI_T.shareModal.download}
              </button>

              <button onClick={copyLink}
                style={{
                  padding: '14px', minHeight: '48px', borderRadius: '10px',
                  border: '1px solid rgba(184,146,42,0.4)', background: 'white',
                  color: '#8b6a14', fontSize: '14px', fontWeight: 500, letterSpacing: '0.04em',
                  cursor: 'pointer',
                }}
              >
                {copied ? UI_T.shareModal.copied : UI_T.shareModal.copy}
              </button>

              <div style={{
                fontSize: '12px', color: '#8a7d5e', lineHeight: 1.7,
                padding: '10px 12px', background: 'rgba(184,146,42,0.05)',
                borderRadius: '8px', marginTop: '4px',
              }}>
                <div style={{ marginBottom: '4px', fontWeight: 600, color: '#8b6a14' }}>{UI_T.shareModal.tipsTitle}</div>
                {UI_T.shareModal.tip1}<br />
                {UI_T.shareModal.tip2}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
