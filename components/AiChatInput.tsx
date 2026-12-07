'use client';

import { useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { UX_AI } from '@/lib/i18n/vi-ux-ai';

interface AiChatInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Gọi khi người dùng gửi (nút Gửi hoặc phím Enter). */
  onSubmit: () => void;
  placeholder: string;
  ariaLabel: string;
  /** Nhãn nút khi rảnh / khi đang chờ. */
  submitLabel: string;
  busyLabel: string;
  /** Đang chờ phản hồi: khóa ô nhập và nút. */
  disabled?: boolean;
  /** Giới hạn ký tự (khớp phía máy chủ). */
  maxLength: number;
  /** Cho phép gửi khi ô trống (ví dụ hợp bàn: không câu hỏi thì phân tích chung). */
  allowEmpty?: boolean;
  /** 'panel' = nút vàng như panel luận giải, 'solid' = nút đặc như trang hợp bàn. */
  variant?: 'panel' | 'solid';
  className?: string;
  style?: CSSProperties;
}

/** Ô nhập nhiều dòng tự giãn chiều cao, dùng chung cho luận giải, chat và hợp bàn. */
export default function AiChatInput({
  value, onChange, onSubmit, placeholder, ariaLabel, submitLabel, busyLabel,
  disabled = false, maxLength, allowEmpty = false, variant = 'panel', className, style,
}: AiChatInputProps) {
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const lastHeight = useRef(0);

  // Tự giãn theo nội dung; max-height trong CSS quyết định lúc nào thì cuộn bên trong.
  useLayoutEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const next = el.scrollHeight + (el.offsetHeight - el.clientHeight);
    el.style.height = `${next}px`;
    // Ô cao lên khi đang gõ ở cuối màn hình: giữ con trỏ trong tầm nhìn
    const grew = el.offsetHeight > lastHeight.current;
    lastHeight.current = el.offsetHeight;
    if (grew && document.activeElement === el) el.scrollIntoView({ block: 'nearest' });
  }, [value]);

  const canSubmit = !disabled && (allowEmpty || value.trim().length > 0);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    // Bộ gõ tiếng Việt (Telex/VNI) dùng Enter để chốt chữ: không được coi là gửi.
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    // Thiết bị cảm ứng: Enter xuống dòng, gửi bằng nút (Ctrl/Cmd+Enter vẫn gửi).
    const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (coarse && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    if (canSubmit) onSubmit();
  };

  const nearLimit = value.length >= maxLength * 0.8;

  return (
    <form
      onSubmit={e => { e.preventDefault(); if (canSubmit) onSubmit(); }}
      className={`ai-chat-form ai-chat-form--${variant}${className ? ` ${className}` : ''}`}
      style={style}
    >
      <div className="ai-chat-row">
        <textarea
          ref={areaRef}
          rows={2}
          value={value}
          maxLength={maxLength}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={e => {
            const el = e.currentTarget;
            setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 300); // tránh bị bàn phím ảo che
          }}
          placeholder={placeholder}
          aria-label={ariaLabel}
          enterKeyHint="enter"
          autoComplete="off"
          disabled={disabled}
          className="ai-chat-textarea"
        />
        <button type="submit" disabled={!canSubmit} className="ai-chat-send ai-focus">
          {disabled && <span className="ai-spinner" aria-hidden="true" />}
          {disabled ? busyLabel : submitLabel}
        </button>
      </div>
      <div className="ai-chat-meta">
        <span className="ai-chat-hint">{UX_AI.input.enterHint}</span>
        {nearLimit && (
          <span className={`ai-chat-count${value.length >= maxLength ? ' is-full' : ''}`}>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </form>
  );
}
