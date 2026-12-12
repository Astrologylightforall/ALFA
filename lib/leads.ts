export const LEAD_STATUSES = ["New", "Contacted", "Booked", "Closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  receivedAt: string;
  name: string;
  phone: string;
  service: string;
  mode: string;
  dob: string;
  tob: string;
  pob: string;
  source: string;
  page: string;
  attribution: Record<string, string>;
  status: LeadStatus;
  adminNotes: string;
};
