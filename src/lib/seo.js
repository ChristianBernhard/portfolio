export const SITE_URL = 'https://www.christian-nicolussi.com'

export const SITE_NAME = 'Christian Nicolussi'

export const SITE_TITLE =
  'Christian Nicolussi — AI Engineering Leader · Voice, Agents & Enterprise AI'

export const SITE_DESCRIPTION =
  'Hands-on AI engineering leader building teams and production systems across voice AI, agentic workflows, multimodal products and enterprise infrastructure.'

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_URL).toString()
}

export function createPageMetadata({
  title,
  description,
  path,
  type = 'website',
  noIndex = false,
}) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_US',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  }
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Christian Nicolussi',
  alternateName: ['Christian Bernhard', 'Christian Nicolussi (geb. Bernhard)'],
  url: SITE_URL,
  jobTitle: 'AI Engineering Leader',
  worksFor: {
    '@type': 'Organization',
    name: 'CANCOM',
    url: 'https://www.cancom.de',
  },
  founder: {
    '@type': 'Organization',
    name: 'AInleuchtend',
    url: 'https://www.ainleuchtend.de',
  },
  sameAs: [
    'https://www.linkedin.com/in/christian-nicolussi-597224199/',
    'https://github.com/ChristianBernhard',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Voice AI',
    'Realtime AI',
    'Agentic AI',
    'Vision-Language Models',
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'Enterprise AI',
    'Sovereign AI',
  ],
  homeLocation: {
    '@type': 'Place',
    name: 'Munich, Germany',
  },
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: 'Christian Bernhard Portfolio',
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  publisher: {
    '@id': `${SITE_URL}/#person`,
  },
}
