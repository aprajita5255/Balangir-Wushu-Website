import { useEffect } from 'react';

/**
 * Reusable full-screen photo lightbox supporting optional Prev/Next navigation.
 */
export default function LightboxModal({
  isOpen,
  items = [],
  currentIndex = 0,
  onClose,
  onChangeIndex,
  ariaLabel = 'Photo viewer',
}) {
  const activeItem = items[currentIndex] || null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, hasMultiple, currentIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !activeItem) return null;

  return (
    <div
      id="lightbox-modal"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="bdwa-modal-backdrop fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-6"
    >
      <div className="bdwa-modal-panel relative max-w-4xl w-full flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="text-body-md text-white truncate">
              {activeItem.caption || activeItem.alt || ''}
            </p>
            {hasMultiple && (
              <span className="text-label-sm text-white/70">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline text-white hover:border-primary shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative flex items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex - 1 + items.length) % items.length)}
              aria-label="Previous image"
              className="absolute left-2 sm:left-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline bg-black/75 text-white hover:border-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                chevron_left
              </span>
            </button>
          )}

          <img
            src={activeItem.src}
            alt={activeItem.alt || activeItem.caption || 'Gallery preview'}
            className="w-full max-h-[75vh] object-contain rounded-md border border-dark-outline bg-black"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % items.length)}
              aria-label="Next image"
              className="absolute right-2 sm:right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline bg-black/75 text-white hover:border-primary"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                chevron_right
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
