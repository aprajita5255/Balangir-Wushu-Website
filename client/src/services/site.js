import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import {
  HERO_DATA,
  QUICK_NAV_CARDS,
  ABOUT_DATA,
  PARTNERS_SPONSORS,
  SITE_CONFIG,
  RECOGNITIONS_DATA,
} from '../data/siteData';

export async function getHome() {
  if (isPublicApiEnabled()) return publicApi.getHome();
  return { hero: HERO_DATA };
}

export async function getAbout() {
  if (isPublicApiEnabled()) return publicApi.getAbout();
  return { about: ABOUT_DATA };
}

export async function getRecognitions() {
  if (isPublicApiEnabled()) return publicApi.getRecognitions();
  return { recognitions: RECOGNITIONS_DATA };
}

export async function getContactInfo() {
  if (isPublicApiEnabled()) return publicApi.getContactInfo();
  return SITE_CONFIG;
}

export function getQuickNavCards() {
  return QUICK_NAV_CARDS;
}

export function getAboutData() {
  return ABOUT_DATA;
}

export function getPartnersSponsors() {
  return PARTNERS_SPONSORS;
}

export function getSiteConfig() {
  return SITE_CONFIG;
}

export function getHeroData() {
  return HERO_DATA;
}

export async function submitEnquiry(data) {
  if (isPublicApiEnabled()) return publicApi.submitEnquiry(data);
  throw new Error('API_DISABLED');
}
