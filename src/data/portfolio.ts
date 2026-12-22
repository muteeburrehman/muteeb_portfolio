export const EMAIL = 'info@muteeblabs.com'
export const BOOK_CALL_PATH = '/book'
export const SITE_BRAND = 'Muteeb Labs'
export const LEGAL_ENTITY = 'Muteeb Labs LLC'
export const LEGAL_ADDRESS_LINES = [
  '1209 Mountain Road Pl NE, Ste N',
  'Albuquerque, NM 87110, USA',
] as const

/** Legal pages (/privacy, /data-deletion) and the Instagram DM automation they cover. */
export const LEGAL_UPDATED = 'December 22, 2026'
/** Instagram accounts the DM bot runs on. Add any new account here before switching the bot on for it. */
export const INSTAGRAM_COMPANY = '@muteeblabs'
export const INSTAGRAM_FOUNDER = '@shipitwithmuteeb'
export const INSTAGRAM_ACCOUNTS = `${INSTAGRAM_COMPANY} and ${INSTAGRAM_FOUNDER}`
export const DM_BOT_NAME = 'Ship It DM Bot'
export const SITE_LOGO = '/logo.png'
export const NAME = 'Muteeb Ur Rehman'
/** The one call to action used across the site. */
export const CTA_LABEL = 'Book a free consultation'

/** Company profiles. Also listed in the structured data for search engines. */
export const COMPANY_SOCIALS = [
  ['LinkedIn', 'https://www.linkedin.com/company/muteeblabs/'],
  ['Instagram', 'https://www.instagram.com/muteeblabs/'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61592138060827'],
] as const

/** Founder's own profiles, posted under the name "Ship It with Muteeb". */
export const FOUNDER_SOCIALS = [
  ['Instagram', 'https://www.instagram.com/shipitwithmuteeb/'],
  ['TikTok', 'https://www.tiktok.com/@shipitwithmuteeb'],
  ['Facebook', 'https://www.facebook.com/shipitwithmuteeb/'],
] as const
export const FOUNDER_LINKEDIN_URL = 'https://www.linkedin.com/in/muteeb-ur-rehman-091a2628a/'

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
  'AI Promo Videos & Ads',
  'Consultation',
  'Other',
] as const

/** Optional question on the contact form. The first choice is the default and is not sent. */
export const CONTACT_BUDGETS = [
  'Not sure yet',
  'Under $1,000',
  '$1,000 to $5,000',
  '$5,000 to $15,000',
  'More than $15,000',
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
    caseStudy: '/case-study/pitprize',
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

/**
 * Real client quotes only, used with permission. The section stays off the site while this is empty.
 * Example: { quote: '...', name: 'Full name', role: 'Owner, Business name' },
 */
export const TESTIMONIALS: readonly { quote: string; name: string; role: string }[] = []

type CaseStudy = {
  headline: string
  overview: string
  liveUrl: string
  stack: readonly string[]
  challenge: readonly string[]
  approach: readonly string[]
  delivered: readonly string[]
  results: readonly string[]
}

export const CASE_STUDIES: Record<WorkId, CaseStudy> = {
  pitprize: {
    headline: 'A racing contest platform with real cash prizes',
    overview:
      'PitPrize lets racing fans pick a team of drivers, enter contests and compete for cash prizes. We built the whole product: the website fans use, the admin area behind it, and the scoring and payments in between.',
    liveUrl: 'https://pitprize.com',
    stack: ['React', 'Python', 'Django', 'PostgreSQL', 'Redis', 'Stripe'],
    challenge: [
      'Real money is involved, so scores, rankings and prizes have to be right every time.',
      'Entries have to close on time, before the race gives anyone an advantage.',
      'Some contests do not fill up, and those players need their entry fee back.',
      'Staff need to run races, contests and prizes without calling a developer.',
    ],
    approach: [
      'Mapped how money moves through the platform, from deposit to prize, so it could be agreed with the client.',
      'Added payments in stages: card deposits first, then support for bank withdrawals.',
      'Kept improving it during the 2026 season, with faster pages, archives for old races and simpler admin screens.',
    ],
    delivered: [
      'Team picking, contest entry and a wallet for every player.',
      'Scoring from race results, with tie-break rules and prize splits that adjust to the number of entries.',
      'Contests that lock on schedule, or cancel and refund players when too few people enter.',
      'Leaderboards that update live.',
      'Card payments through Stripe and automatic emails to players.',
      'An admin area for races, drivers, contests and payouts.',
    ],
    results: [
      'Live at pitprize.com for the 2026 season.',
      'Staff set up races, contests and prize splits themselves.',
      'Entry fees, prizes and refunds are handled and recorded in one place.',
    ],
  },
  marblesemen: {
    headline: 'An online store for a Wagyu genetics business',
    overview:
      'Marble Semen sells genetically tested Fullblood Wagyu semen and embryos to breeders across the United States. They needed more than a brochure site — a reliable system to present inventory, educate buyers, and support orders without running the business on spreadsheets and phone tag.',
    liveUrl: 'https://marblesemen.com',
    stack: ['React', 'Django', 'PostgreSQL', 'AWS', 'Authorize.net'],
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
  },
}
