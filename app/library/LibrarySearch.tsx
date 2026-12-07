'use client';
import { UI_T } from '@/lib/i18n/vi-ui-t';

/**
 * Ô tìm kiếm kho cổ tịch — client component
 *
 * Nhập → tìm → chuyển tới /library/search?q=xxx
 */

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

export default function LibrarySearch() {
  const [q, setQ] = useState('');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const submit = () => {
    const query = q.trim();
    if (!query) return;
    startTransition(() => {
      router.push(`/library/search?q=${encodeURIComponent(query)}`);
    });
  };

  return (
    <div className="library-search" style={{
      display: 'flex',
      gap: '8px',
      padding: '6px',
      background: 'var(--bg-card)',
      border: '1px solid rgba(184,146,42,0.3)',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(184,146,42,0.08)',
    }}>
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        placeholder={UI_T.library.searchPlaceholder}
        aria-label={UI_T.library.searchPlaceholder}
        type="search"
        enterKeyHint="search"
        style={{
          flex: 1,
          minWidth: 0,
          padding: '10px 12px',
          border: 'none',
          outline: 'none',
          fontSize: '16px',
          color: 'var(--tx-0)',
          background: 'transparent',
        }}
      />
      <button
        onClick={submit}
        disabled={isPending || !q.trim()}
        style={{
          padding: '10px 18px',
          minHeight: '44px',
          flexShrink: 0,
          borderRadius: '8px',
          border: 'none',
          background: 'linear-gradient(135deg, #d4a948 0%, #b8922a 100%)',
          color: 'white',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.02em',
          cursor: q.trim() ? 'pointer' : 'not-allowed',
          opacity: q.trim() ? 1 : 0.5,
        }}
      >
        {isPending ? '…' : UI_T.library.searchBtn}
      </button>
    </div>
  );
}
