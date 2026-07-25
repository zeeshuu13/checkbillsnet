import { getSiteUrl } from "@/lib/seo/siteUrl";

type Step = { name: string; text: string };

/** Generic HowTo schema for the per-DISCO instructional guide pages. */
export function DiscoHowToJsonLd({
  path,
  name,
  description,
  totalTime,
  steps,
}: {
  path: string;
  name: string;
  description: string;
  totalTime: string;
  steps: Step[];
}) {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime,
    url: `${base}${path}`,
    step: steps.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
