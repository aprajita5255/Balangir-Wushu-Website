import { useEffect } from 'react';

function getEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com') && u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}?autoplay=0&rel=0`;
    }
    if (u.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}?autoplay=0&rel=0`;
    }
    return null;
  } catch {
    return null;
  }
}

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;
    function handleEsc(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [video, onClose]);

  if (!video) return null;

  const embedUrl = getEmbedUrl(video.videoUrl);
  const isDirectVideo = video.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(video.videoUrl);

  return (
    <div
      id="video-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="bdwa-modal-backdrop fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
    >
      <div className="bdwa-modal-panel relative max-w-4xl w-full rounded-md border border-crimson-outline bg-dark-surface-container p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-label-sm uppercase tracking-wider text-dark-crimson-text">
              {[video.category, video.duration].filter(Boolean).join(' · ')}
            </span>
            <h3 className="font-title text-title-lg text-white">{video.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline text-white hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="relative aspect-video w-full rounded-md overflow-hidden border border-dark-outline bg-black flex items-center justify-center">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : isDirectVideo ? (
            <video
              src={video.videoUrl}
              poster={video.poster}
              controls
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <>
              <img
                src={video.poster || '/assets/images/wushu/wushu-journey.jpg'}
                alt={video.title}
                className="w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6">
                <span className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-4xl" aria-hidden="true">
                    play_arrow
                  </span>
                </span>
                <p className="text-body-md text-white font-medium">
                  Video Player Placeholder — Official BDWA video link will play here once published.
                </p>
                {video.videoUrl && (
                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-crimson-outline bg-primary/20 text-label-sm text-white hover:bg-primary/40"
                  >
                    <span>Open Video Link</span>
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
