import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { FEATURED_CAROUSEL_PHOTOS, GALLERY_ALBUMS, VIDEO_GALLERY } from '../data/galleryData';

export async function getGallery() {
  if (isPublicApiEnabled()) return publicApi.getGallery();
  return {
    featuredPhotos: FEATURED_CAROUSEL_PHOTOS,
    albums: GALLERY_ALBUMS,
    videos: VIDEO_GALLERY,
  };
}

export async function getAlbumBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getAlbumBySlug(slug);
  const album = GALLERY_ALBUMS.find((a) => a.slug === slug) || null;
  return { album };
}
