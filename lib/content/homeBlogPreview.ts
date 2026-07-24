/** Minimal fields for homepage “Guides” cards — server-only aggregation to avoid bundling full blog JSON in client JS. */
export type HomeBlogPreviewItem = {
  slug: string;
  title: string;
  date: string;
  description: string;
};
