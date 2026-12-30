interface Faq {
  q: string;
  a: string;
}

/**
 * Renders FAQPage structured data (JSON-LD) inline so search engines
 * can pick up question/answer pairs for rich results.
 */
export function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
