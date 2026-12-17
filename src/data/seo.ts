import { FAQ } from './faq'
import { EMAIL, LEGAL_ENTITY, LINKEDIN_URL, NAME, SITE_BRAND } from './portfolio'
import { SERVICES } from './services'

export const SITE_URL = 'https://muteeblabs.com'

type Meta = { title: string; description: string; noindex?: boolean }

const PAGES: Record<string, Meta> = {
  '/': {
    title: 'Custom Software Development in Albuquerque | Muteeb Labs',
    description:
      'Outgrown your spreadsheets? Muteeb Labs builds custom web platforms, inventory systems and automation around how your business works. Book a free call.',
  },
  '/contact': {
    title: 'Contact Muteeb Labs | Custom Software Development',
    description:
      'Tell us about your software project. Muteeb Labs usually replies within one day, or you can book a free 30-minute call.',
  },
  '/book': {
    title: 'Book a Free Software Consultation | Muteeb Labs',
    description:
      'Pick a time for a free 30-minute video call with Muteeb Labs about your custom software, inventory or automation project.',
  },
  '/case-study/marblesemen': {
    title: 'Case Study: Wagyu Genetics Online Store | Muteeb Labs',
    description:
      'How Muteeb Labs replaced spreadsheets with an online store and genetics catalog for Marble Semen, a US Fullblood Wagyu business.',
  },
  '/privacy': {
    title: 'Privacy Policy | Muteeb Labs',
    description:
      'How Muteeb Labs LLC collects, uses and protects information from muteeblabs.com and the Ship It DM Bot on our Instagram accounts @muteeblabs and @shipitwithmuteeb.',
  },
  '/data-deletion': {
    title: 'Data Deletion Instructions | Muteeb Labs',
    description:
      'How to ask Muteeb Labs LLC to delete your information, including data from the Ship It DM Bot on @muteeblabs and @shipitwithmuteeb.',
  },
  '/book/cancel': { title: 'Cancel a call | Muteeb Labs', description: 'Cancel a booked call.', noindex: true },
}

for (const service of SERVICES) {
  PAGES[service.path] = { title: `${service.seoTitle} | ${SITE_BRAND}`, description: service.intro }
}

const NOT_FOUND: Meta = {
  title: 'Page not found | Muteeb Labs',
  description: "This page doesn't exist or has moved.",
  noindex: true,
}

/** Pages written to static HTML at build time. */
export const PRERENDER_PATHS = Object.keys(PAGES)

export const metaFor = (path: string): Meta => PAGES[path] ?? NOT_FOUND

export function jsonLdFor(path: string): object[] {
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: SITE_BRAND,
    legalName: LEGAL_ENTITY,
    url: SITE_URL,
    email: EMAIL,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    image: `${SITE_URL}/images/og-image.jpg`,
    description: PAGES['/'].description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1209 Mountain Road Pl NE, Ste N',
      addressLocality: 'Albuquerque',
      addressRegion: 'NM',
      postalCode: '87110',
      addressCountry: 'US',
    },
    founder: { '@type': 'Person', name: NAME, jobTitle: 'Founder and lead engineer' },
    sameAs: [LINKEDIN_URL],
  }
  const items: object[] = [business]

  const service = SERVICES.find((item) => item.path === path)
  if (service) {
    items.push(
      {
        '@type': 'Service',
        name: service.seoTitle,
        description: service.intro,
        url: SITE_URL + path,
        provider: { '@id': business['@id'] },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: service.name, item: SITE_URL + path },
        ],
      },
    )
  }
  if (path === '/') {
    items.push({
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  }
  return items
}
