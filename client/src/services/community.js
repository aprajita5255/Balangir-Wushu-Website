import { publicApi } from '../api/publicApi';
import { isPublicApiEnabled } from '../config/publicApiFlag';
import {
  FAQS_LIST,
  TESTIMONIALS_LIST,
  TESTIMONIAL_CATEGORIES,
  ENQUIRY_TOPICS,
} from '../data/communityData';

export async function getFaqs() {
  if (isPublicApiEnabled()) return publicApi.getFaqs();
  const visibleFaqs = FAQS_LIST.filter((f) => f.visible !== false).sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );
  return { faqs: visibleFaqs };
}

export async function getTestimonials(category) {
  if (isPublicApiEnabled()) return publicApi.getTestimonials(category);
  const visibleTestimonials = TESTIMONIALS_LIST.filter((t) => t.visible !== false).sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
  );
  return { testimonials: visibleTestimonials };
}

export function getTestimonialCategories() {
  return TESTIMONIAL_CATEGORIES;
}

export function getEnquiryTopics() {
  return ENQUIRY_TOPICS;
}

export async function submitQuestion(data) {
  if (isPublicApiEnabled()) return publicApi.submitQuestion(data);
  throw new Error('API_DISABLED');
}
