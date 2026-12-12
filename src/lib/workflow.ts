export const publicationWorkflow = [
  "draft",
  "in_review",
  "approved",
  "published",
  "archived",
] as const;

export type PublicationStatus = (typeof publicationWorkflow)[number];

export function canTransitionPublication(
  from: PublicationStatus,
  to: PublicationStatus,
  publisher: boolean,
): boolean {
  if (to === "approved" || to === "published" || to === "archived") {
    return publisher;
  }

  if (from === "published" && to === "draft") {
    return false;
  }

  return publicationWorkflow.indexOf(to) >= 0;
}
