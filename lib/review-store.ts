import "server-only";
import { store } from "@/lib/store";
import type { Review } from "@/lib/reviews";

export const listReviews = async () => (await store.list<Review>("reviews")).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

/** Published reviews for the public page. Never throws, so the page still renders if storage is down. */
export async function publishedReviews(): Promise<Review[]> {
  try {
    return (await listReviews()).filter((r) => r.status === "Published");
  } catch {
    return [];
  }
}
