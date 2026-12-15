// Fælles JSON-LD-byggeklodser (schema.org), så forside, branchesider og engelsk version peger på de samme enheder.
const SITE = 'https://rieck.ai';
export const BUSINESS_ID = `${SITE}/#business`;
export const PERSON_ID = `${SITE}/#mikael`;

// Profiler andre steder, der handler om Rieck eller Mikael (LinkedIn, Google Business Profile, Rotary osv.).
// Tilføj links her, når de findes: de kobler Rieck sammen med omtale andre steder for Google og AI-modeller.
export const BUSINESS_SAME_AS: string[] = [];
export const PERSON_SAME_AS: string[] = ['https://www.linkedin.com/in/mikaelrieck/'];

const sameAs = (l: string[]) => (l.length ? { sameAs: l } : {});

export const person = (en: boolean) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Mikael Rieck Kousgaard',
  alternateName: 'Mikael Rieck',
  url: `${SITE}${en ? '/en/' : '/'}#mikael`,
  jobTitle: en ? 'AI adviser' : 'AI-rådgiver',
  worksFor: { '@id': BUSINESS_ID },
  homeLocation: { '@type': 'Place', name: 'Kalundborg' },
  memberOf: { '@type': 'Organization', name: 'Rotary Kalundborg' },
  knowsAbout: en
    ? ['AI for small businesses', 'Online marketing', 'Automation', 'Accounting and audit']
    : ['AI i små virksomheder', 'Online marketing', 'Automatisering', 'Revision og regnskab'],
  ...sameAs(PERSON_SAME_AS),
});

export const faqPage = (faq: { q: string; a: string }[], en: boolean) => ({
  '@type': 'FAQPage',
  ...(en ? { inLanguage: 'en' } : {}),
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

// Brancheside: ydelsen for netop den branche + brødkrummer, der svarer til den synlige sti.
export const brancheGraph = (o: {
  en: boolean;
  url: string;
  crumb: string; // den synlige brødkrumme, fx "AI til tømrer" / "AI for carpenters"
  ydelse: string; // fx "AI-analyse til tømrer"
  beskrivelse: string;
  faq: { q: string; a: string }[];
  oversigt: { navn: string; url: string };
}) => ({
  '@context': 'https://schema.org',
  '@graph': [
    faqPage(o.faq, o.en),
    {
      '@type': 'Service',
      '@id': `${o.url}#service`,
      name: o.ydelse,
      serviceType: o.en ? 'AI consulting' : 'AI-rådgivning',
      description: o.beskrivelse,
      url: o.url,
      provider: { '@id': BUSINESS_ID },
      areaServed: [{ '@type': 'City', name: 'Kalundborg' }, { '@type': 'AdministrativeArea', name: o.en ? 'Region Zealand' : 'Region Sjælland' }],
      availableLanguage: o.en ? ['en', 'da'] : ['da', 'en'],
      offers: { '@type': 'Offer', price: '4995', priceCurrency: 'DKK', priceSpecification: { '@type': 'PriceSpecification', price: '4995', priceCurrency: 'DKK', valueAddedTaxIncluded: false } },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Rieck', item: `${SITE}${o.en ? '/en/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: o.oversigt.navn, item: o.oversigt.url },
        { '@type': 'ListItem', position: 3, name: o.crumb, item: o.url },
      ],
    },
  ],
});
