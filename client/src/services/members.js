import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import { MEMBERS_LIST, MEMBER_DETAILS_MAP } from '../data/membersData';
import { PARTNERS_SPONSORS, SITE_CONFIG } from '../data/siteData';

export async function getMembers() {
  if (isPublicApiEnabled()) return publicApi.getMembers();
  const visibleMembers = MEMBERS_LIST.filter((m) => m.visible !== false).sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );
  return { members: visibleMembers, partners: PARTNERS_SPONSORS };
}

export async function getMemberBySlug(slug) {
  if (isPublicApiEnabled()) return publicApi.getMemberBySlug(slug);
  const member = MEMBER_DETAILS_MAP[slug] || null;
  return { member };
}

export function getMemberDetailsMap() {
  return MEMBER_DETAILS_MAP;
}

export function getSiteConfig() {
  return SITE_CONFIG;
}
