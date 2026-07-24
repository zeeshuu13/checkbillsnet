import { getSiteUrl } from "@/lib/seo/siteUrl";

/** ItemList of blog posts for the /blog index (discoverability / AEO). */
export function BlogIndexItemListJsonLd({
  posts,
}: {
  posts: { slug: string; title: string; description: string }[];
}) {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Electricity bill guides & articles — Pakistan",
    description: "Expert guides on Pakistani electricity bills, tariffs, and payments.",
    numberOfItems: posts.length,
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${base}/blog/${p.slug}`,
      name: p.title,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
