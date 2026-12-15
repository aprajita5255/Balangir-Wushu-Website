import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { DOJOS_LIST, TOWN_LOCALITIES, DISTRICT_CENTRES } from '../data/dojosData';

export async function getDojos(params = {}) {
  if (isPublicApiEnabled()) return publicApi.getDojos(params);
  const visibleDojos = DOJOS_LIST.filter((d) => d.visible !== false).sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );
  return { dojos: visibleDojos };
}

export async function getDojoBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getDojoBySlug(slug);
  const dojo = DOJOS_LIST.find((d) => d.slug === slug) || null;
  return { dojo };
}

export function getTownLocalities() {
  return TOWN_LOCALITIES;
}

export function getDistrictCentres() {
  return DISTRICT_CENTRES;
}
