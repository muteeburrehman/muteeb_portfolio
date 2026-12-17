export const EMAIL = 'info@muteeblabs.com'
export const BOOK_CALL_PATH = '/book'
export const SITE_BRAND = 'Muteeb Labs'
export const LEGAL_ENTITY = 'Muteeb Labs LLC'
export const LEGAL_ADDRESS_LINES = [
  '1209 Mountain Road Pl NE, Ste N',
  'Albuquerque, NM 87110, USA',
] as const

/** Legal pages (/privacy, /data-deletion) and the Instagram DM automation they cover. */
export const LEGAL_UPDATED = 'December 17, 2026'
/** Instagram accounts the DM bot runs on. Add any new account here before switching the bot on for it. */
export const INSTAGRAM_COMPANY = '@muteeblabs'
export const INSTAGRAM_FOUNDER = '@shipitwithmuteeb'
export const INSTAGRAM_ACCOUNTS = `${INSTAGRAM_COMPANY} and ${INSTAGRAM_FOUNDER}`
export const DM_BOT_NAME = 'Ship It DM Bot'
export const SITE_LOGO = '/logo.png'
export const NAME = 'Muteeb Ur Rehman'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/muteeblabs'

/** Shown on site + kept in sync with MAIL_REPLY_WINDOW in .env */
export const REPLY_TIME = 'usually within one day'

export const CLIENTS = ['LCT', 'Marble Semen', 'PitPrize', "Danny's Jewelry"] as const

export const CONTACT_TOPICS = [
  'Custom Software Project',
  'Contest / Racing Platform',
  'Inventory System',
  'CJIS / Compliance Booking',
  'Livestock / Agribusiness',
  'Software Testing / QA',
  'AI / Automation',
  'Consultation',
  'Other',
] as const

export type WorkId = 'pitprize' | 'marblesemen'

type Work = {
  name: string
  summary: string
  /** File name in public/work, without the -720 / -1280 size suffix. */
  image: string
  imageAlt: string
  facts: readonly (readonly [string, string])[]
  url?: string
  caseStudy?: string
  service: string
}

/** Pictures show real screens from the live products. */
export const WORK: Record<WorkId, Work> = {
  pitprize: {
    name: 'PitPrize',
    summary:
      'Racing fans build a team, predict the results and compete for cash prizes. We built the whole product, from the scoring engine to payments.',
    image: 'pitprize',
    imageAlt: 'PitPrize contest website shown on a laptop',
    facts: [
      ['Industry', 'Motorsport'],
      ['We built', 'Scoring, prize pools, payments, leaderboards, admin'],
      ['Built with', 'React, Python, PostgreSQL, Stripe'],
    ],
    url: 'https://pitprize.com',
    service: '/contest-platforms',
  },
  marblesemen: {
    name: 'Marble Semen',
    summary:
      'A Wagyu breeder was selling from spreadsheets. Now buyers across the US compare bulls, check prices and order online.',
    image: 'marblesemen',
    imageAlt: 'Marble Semen cattle genetics store shown on a laptop and a phone',
    facts: [
      ['Industry', 'Cattle genetics'],
      ['We built', 'Catalog, custom Bull Battery tool, cart, checkout'],
      ['Built with', 'React, Django, PostgreSQL, AWS, Authorize.net'],
    ],
    url: 'https://marblesemen.com',
    service: '/livestock-software',
    caseStudy: '/case-study/marblesemen',
  },
}

export const MARBLESEMEN_CASE_STUDY = {
  slug: 'marblesemen',
  title: 'MarbleSemen.com',
  subtitle: 'Fullblood Wagyu genetics platform for a US cattle operation',
  client: 'Marble Semen',
  industry: 'Livestock · Cattle genetics · E-commerce',
  location: 'United States',
  liveUrl: 'https://marblesemen.com',
  stack: ['React', 'Django', 'PostgreSQL', 'AWS', 'Authorize.net'],
  role: 'Full-stack development partner',
  timeline: 'Multi-phase delivery · Production',
  overview:
    'Marble Semen sells genetically tested Fullblood Wagyu semen and embryos to breeders across the United States. They needed more than a brochure site — a reliable system to present inventory, educate buyers, and support orders without running the business on spreadsheets and phone tag.',
  challenge: [
    'Inventory and genetics data lived in spreadsheets — hard to keep accurate and impossible to scale.',
    'Buyers needed a professional, trustworthy storefront that reflects premium Wagyu genetics.',
    'The team wanted custom tools (including a “Bull Battery” experience) without off-the-shelf e-commerce limits.',
    'Content, catalog, and checkout flows had to work for a niche B2B audience, not generic retail shoppers.',
  ],
  approach: [
    'Discovery sessions with the client to map semen SKUs, embryos, genetics terminology, and sales workflow.',
    'Designed a clear information architecture: catalog, process pages, specials, and buyer-focused CTAs.',
    'Built a maintainable full-stack architecture with a React front end and Django API on PostgreSQL.',
    'Deployed on AWS with a production-minded setup so the site stays fast and available for US traffic.',
  ],
  delivered: [
    'Public storefront with genetics-focused branding and mobile-responsive layout.',
    'Product catalog for semen and embryos with structured categories and merchandising.',
    'Custom “Bull Battery” tool and supporting content pages for the sales process.',
    'Shopping cart and Authorize.net checkout flows aligned with how the client sells today.',
    'Admin-friendly structure so the team can evolve catalog and content over time.',
  ],
  results: [
    'Live production site serving real US customers at marblesemen.com.',
    'Replaced ad-hoc spreadsheet workflows with a single source of truth online.',
    'Professional digital presence that matches the premium positioning of Fullblood Wagyu genetics.',
    'Authorize.net payments live in production; foundation in place for CRM hooks and deeper herd-management features.',
  ],
} as const
