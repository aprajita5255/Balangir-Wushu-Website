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
  return { faqs: FAQS_LIST };
}

export async function getTestimonials(category) {
  if (isPublicApiEnabled()) return publicApi.getTestimonials(category);
  return { testimonials: TESTIMONIALS_LIST };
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
