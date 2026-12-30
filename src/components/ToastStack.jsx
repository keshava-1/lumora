import React from 'react';

export function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="lumora-toast-stack" id="lumoraToastStack" aria-live="polite" aria-label="Notifications">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`lumora-toast ${t.type}${t.leaving ? ' out' : ''}`}
          onClick={() => onDismiss(t.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onDismiss(t.id);
          }}
        >
          <span>{t.msg}</span>
          <span style={{ opacity: 0.6, fontSize: '13px' }}>&times;</span>
        </div>
      ))}
    </div>
  );
}
