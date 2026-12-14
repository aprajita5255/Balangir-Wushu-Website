import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { DOJOS_LIST, TOWN_LOCALITIES, DISTRICT_CENTRES } from '../data/dojosData';

export async function getDojos(params = {}) {
  if (isPublicApiEnabled()) return publicApi.getDojos(params);
  return { dojos: DOJOS_LIST };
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
