export interface LocalServiceInput {
  name: string;
  url: string;
  description: string;
  telephone?: string;
  email?: string;
  areaServed: string[];
  sameAs?: string[];
}

export function buildProfessionalServiceJsonLd(input: LocalServiceInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: input.name,
    url: input.url,
    description: input.description,
    ...(input.telephone ? { telephone: input.telephone } : {}),
    ...(input.email ? { email: input.email } : {}),
    areaServed: input.areaServed.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
    ...(input.sameAs?.length ? { sameAs: input.sameAs } : {}),
  };
}

export function buildFaqPageJsonLd(
  items: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
