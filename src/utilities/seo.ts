import { getServerSideURL } from './getURL'

interface Article {
  title: string
  description: string
  slug: string
  author?: string
  publishedDate?: string
  image?: string
}

interface Organization {
  name: string
  description: string
  url: string
  logo?: string
}

/**
 * Génère le schéma JSON-LD pour un article
 */
export function generateArticleSchema(article: Article) {
  const baseUrl = getServerSideURL()
  const url = `${baseUrl}/analyses/${article.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: article.image || `${baseUrl}/og-image.jpg`,
    url,
    datePublished: article.publishedDate || new Date().toISOString(),
    author: {
      '@type': 'Person',
      name: article.author || 'I-Dialogos Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'I-Dialogos Think Tank',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
  }
}

/**
 * Génère le schéma JSON-LD pour une organisation
 */
export function generateOrganizationSchema(org: Organization = {
  name: 'I-Dialogos Think Tank',
  description: 'Laboratoire d\'idées géopolitique francophone',
  url: getServerSideURL(),
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: org.name,
    description: org.description,
    url: org.url,
    logo: org.logo || `${org.url}/logo.png`,
    sameAs: [
      'https://twitter.com/idialogos',
      'https://linkedin.com/company/idialogos',
      'https://instagram.com/idialogos',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+33-1-XX-XX-XX-XX',
      contactType: 'Customer Support',
    },
  }
}

/**
 * Génère le schéma JSON-LD pour un événement
 */
export function generateEventSchema(event: {
  name: string
  description: string
  startDate: string
  endDate: string
  location: string
  image?: string
  url?: string
}) {
  const baseUrl = getServerSideURL()

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    image: event.image || `${baseUrl}/og-image.jpg`,
    location: {
      '@type': 'Place',
      name: event.location,
    },
    url: event.url || baseUrl,
    organizer: {
      '@type': 'Organization',
      name: 'I-Dialogos Think Tank',
      url: baseUrl,
    },
  }
}

/**
 * Génère le schéma JSON-LD pour une personne (expert)
 */
export function generatePersonSchema(person: {
  name: string
  jobTitle: string
  description: string
  image?: string
  url?: string
  affiliation?: string
}) {
  const baseUrl = getServerSideURL()

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.description,
    image: person.image || `${baseUrl}/default-avatar.jpg`,
    url: person.url || baseUrl,
    affiliation: {
      '@type': 'Organization',
      name: person.affiliation || 'I-Dialogos Think Tank',
    },
  }
}

/**
 * Ajoute un script JSON-LD au head
 */
export function getJsonLdScript(schema: any) {
  return {
    __html: JSON.stringify(schema),
  }
}
