export type Release = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** ISO date, e.g. "2027-01-15" */
  date: string;
  issuer: string;
};

export const TOPICS = ["Company", "Products & services", "Network", "Partnerships", "Corporate responsibility"];

/**
 * Approved, published releases only — newest first. Empty until the first
 * official statement is issued; the page never shows placeholders.
 */
export const RELEASES: Release[] = [];
