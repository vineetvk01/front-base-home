// JSON-LD builders. Every one of these is derived from data the page already
// renders — the FAQ answers come from sections/faq.js, the price range from
// sections/pricing.js — because structured data that disagrees with the visible
// page is a manual-action risk, not just a wasted tag.
import { SITE_URL, canonicalFor } from 'lib/site';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationSchema = () => ({
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Frontbase',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/assets/gravity-icon.png`,
  },
});

// AggregateOffer rather than one Offer per tier: the plans differ by send
// allowance, not by what the product is, so the honest summary is the range.
export const softwareApplicationSchema = (plans) => {
  const prices = plans.map((plan) => plan.monthly);
  return {
    '@type': 'SoftwareApplication',
    name: 'Frontbase',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Email newsletter platform',
    operatingSystem: 'Web',
    url: SITE_URL,
    publisher: { '@id': ORGANIZATION_ID },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: plans.length,
    },
  };
};

// `items` is sections/faq.js's own faqData, so the answer text in the markup and
// the answer text in the schema cannot drift apart.
export const faqPageSchema = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
});

// crumbs: [{ name, path }] from the site root downwards. The last crumb is the
// current page and still gets an item URL, which Google accepts and prefers.
export const breadcrumbSchema = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: canonicalFor(path),
  })),
});

export const articleSchema = ({ title, description, date, author, canonical, image }) => ({
  '@type': 'Article',
  headline: title,
  description,
  datePublished: date,
  dateModified: date,
  author: { '@type': 'Organization', name: author },
  publisher: { '@id': ORGANIZATION_ID },
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  ...(image ? { image } : {}),
});

// One @graph per page rather than several <script> tags: the nodes cross
// reference each other by @id (publisher -> Organization), which only resolves
// when they share a graph.
export const graph = (...nodes) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});
