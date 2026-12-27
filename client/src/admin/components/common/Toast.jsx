import { useState, useCallback, useEffect } from 'react';

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  const _addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__bdwa_addToast = _addToast;
    }
  }, [_addToast]);

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto w-64 p-4 rounded-sm shadow-lg flex items-start gap-3 ${
            t.type === 'error'
              ? 'border border-error/50 bg-error/10 text-error'
              : 'border border-primary/20 bg-primary/5 text-primary'
          }`}
        >
          <span className="material-symbols-outlined shrink-0 mt-0.5">
            {t.type === 'error' ? 'error' : 'check_circle'}
          </span>
          <span className="text-body-sm">{t.message}</span>
          <button
            type="button"
            onClick={() => removeToast(t.id)}
            className="ml-auto text-dark-on-surface-variant hover:text-dark-on-surface"
            aria-label="Dismiss"
          >
            <span className="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}
