import { FAQ } from './faq'
import {
  COMPANY_SOCIALS,
  EMAIL,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_SOCIALS,
  LEGAL_ENTITY,
  NAME,
  SITE_BRAND,
  WORK,
} from './portfolio'
import { SERVICES } from './services'

export const SITE_URL = 'https://muteeblabs.com'

const DEFAULT_IMAGE = '/images/og-image.jpg?v=2'

/** `image` is the 1200x630 link preview. Chat apps crop the sides, so keep the message in the middle. */
type Meta = { title: string; description: string; noindex?: boolean; image?: string }

const PAGES: Record<string, Meta> = {
  '/': {
    title: 'Custom Software Development in Albuquerque | Muteeb Labs',
    description:
      'Outgrown your spreadsheets? Muteeb Labs builds custom software, inventory systems and AI automation around how your business works. Book a free consultation.',
  },
  '/contact': {
    title: 'Tell Us About Your Software Project | Muteeb Labs',
    description:
      'Describe the software you need and Muteeb Labs will reply, usually within one day. Or book a free 30-minute consultation.',
  },
  '/book': {
    title: 'Book a Free Software Consultation | Muteeb Labs',
    description:
      'Pick a time for a free 30-minute video call with Muteeb Labs about your custom software, inventory or automation project.',
  },
  '/tax-intake': {
    title: 'AI Tax Document Intake for CPA Firms | Muteeb Labs',
    description:
      'Clients snap a photo of a W-2 or 1099. AI reads it, files it in their Drive folder and updates your tracker. Try the live demo. Setup files free until January 31.',
    image: '/images/tax-intake/og-image.jpg?v=2',
  },
  '/tax-demo': {
    title: 'Live Demo: AI Tax Document Intake | Muteeb Labs',
    description: 'See a W-2 photo get read, filed and ticked off in a tracker. Then try it with the real AI, using a sample form.',
    noindex: true,
    image: '/images/tax-intake/og-image.jpg?v=2',
  },
  '/case-study/pitprize': {
    title: 'Case Study: Racing Contest Platform | Muteeb Labs',
    description:
      'How Muteeb Labs built PitPrize, a racing contest platform with live leaderboards, automatic scoring, Stripe payments and cash prizes.',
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
  '/book/cancel': { title: 'Cancel a consultation | Muteeb Labs', description: 'Cancel a booked consultation.', noindex: true },
}

for (const service of SERVICES) {
  PAGES[service.path] = { title: `${service.seoTitle} | ${SITE_BRAND}`, description: service.seoDescription ?? service.intro }
}

const NOT_FOUND: Meta = {
  title: 'Page not found | Muteeb Labs',
  description: "This page doesn't exist or has moved.",
  noindex: true,
}

/** Pages written to static HTML at build time. */
export const PRERENDER_PATHS = Object.keys(PAGES)

export const metaFor = (path: string): Meta => PAGES[path] ?? NOT_FOUND

export const imageFor = (path: string) => SITE_URL + (metaFor(path).image ?? DEFAULT_IMAGE)

export function jsonLdFor(path: string): object[] {
  const business = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: SITE_BRAND,
    legalName: LEGAL_ENTITY,
    url: SITE_URL,
    email: EMAIL,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    image: SITE_URL + DEFAULT_IMAGE,
    description: PAGES['/'].description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1209 Mountain Road Pl NE, Ste N',
      addressLocality: 'Albuquerque',
      addressRegion: 'NM',
      postalCode: '87110',
      addressCountry: 'US',
    },
    founder: {
      '@type': 'Person',
      name: NAME,
      jobTitle: 'Founder and lead engineer',
      sameAs: [FOUNDER_LINKEDIN_URL, ...FOUNDER_SOCIALS.map(([, url]) => url)],
    },
    sameAs: COMPANY_SOCIALS.map(([, url]) => url),
    areaServed: { '@type': 'Country', name: 'United States' },
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_BRAND,
    url: `${SITE_URL}/`,
    publisher: { '@id': business['@id'] },
  }
  const items: object[] = [business, website]
  const breadcrumb = (name: string) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: SITE_URL + path },
    ],
  })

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
      breadcrumb(service.name),
    )
  }
  const study = Object.values(WORK).find((item) => item.caseStudy === path)
  if (study) items.push(breadcrumb(`${study.name} case study`))

  const faq = path === '/' ? FAQ : service?.faq
  if (faq) {
    items.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  }
  return items
}
