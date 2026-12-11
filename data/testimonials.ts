/**
 * Real, permission-cleared reviews only. NEVER invent reviews.
 * The Testimonials section is hidden until at least MIN_TESTIMONIALS entries exist.
 * TODO: add real reviews (name/initials, optional city, service, text, link to the Google review).
 */
export interface Testimonial {
  name: string;
  city?: string;
  service: string;
  text: string;
  reviewUrl?: string;
}

export const MIN_TESTIMONIALS = 3;

export const TESTIMONIALS: Testimonial[] = [];
