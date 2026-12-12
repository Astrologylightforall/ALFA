export const REVIEW_STATUSES = ["Pending", "Published", "Hidden"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export type Review = {
  id: string;
  name: string;
  city: string;
  service: string;
  rating: number; // 1 to 5
  text: string;
  contact: string; // phone or email, private, only for verification
  status: ReviewStatus;
  source: string; // "website" or "admin"
  createdAt: string;
};
