import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';

export function GalleryPreview({ albums, galleryLoading, galleryError, reloadGallery }) {
  const galleryErrorBanner = galleryError ? (
    <ErrorBanner message={galleryError.message} onRetry={reloadGallery} />
  ) : null;

  const featuredAlbums = albums.filter((a) => a.featuredAlbum).slice(0, 3);

  return (
    <section aria-labelledby="home-gallery" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          GALLERY
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          Photo &amp; Video Gallery
        </h2>
      </div>
      <div>
        {galleryLoading && !albums.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : galleryErrorBanner ? (
          galleryErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredAlbums.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No gallery albums available.
              </p>
            ) : (
              featuredAlbums.map((album) => (
                <article key={album.slug} className={CARD}>
                  <img
                    src={album.coverPhoto}
                    alt={album.albumName}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {album.category}
                    </span>
                    <h3 className="font-title text-title-lg line-clamp-2">{album.albumName}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3">
                      {album.shortDescription}
                    </p>
                    <Link
                      to={`/gallery/${album.slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      View Album
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
