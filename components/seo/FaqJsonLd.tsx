type FaqItem = { question: string; answer: string };

/**
 * FAQPage JSON-LD with `speakable` — Google voice search can read FAQ content aloud
 * when questions are marked with a speakable CSS selector.
 */
export function FaqJsonLd({ faqs, speakableSelector = "#faq" }: { faqs: FaqItem[]; speakableSelector?: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [speakableSelector],
    },
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
