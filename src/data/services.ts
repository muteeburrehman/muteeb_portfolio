export type Service = {
  path: string
  seoTitle: string
  name: string
  /** One line, used in lists. */
  summary: string
  headline: string
  intro: string
  features: readonly (readonly [string, string])[]
  audience?: string
  /** File name in public/work, without the -720 / -1280 size suffix. */
  image: string
  imageAlt: string
  /** True when the picture is an example screen rather than client work. */
  example?: boolean
  /** Optional extra sections. A service without them keeps the standard page. */
  steps?: readonly (readonly [string, string])[]
  /** Shows the styles, prices and packages from src/data/videoPricing.ts. */
  videoPricing?: boolean
}

/** "How pricing works" on every service page except the video one, which shows prices. */
export const SOFTWARE_PRICING = [
  ['Free consultation', 'Show us the problem on a 30-minute video call. There is no obligation.'],
  ['Written quote', 'You see the full price and what it includes before any work starts.'],
  ['Start small', 'We can do the most important part first and add the rest when you are ready.'],
  ['What changes the price', 'The size of the job, taking payments, connecting to other software, different types of users and moving old data.'],
] as const

export const SERVICES: readonly Service[] = [
  {
    path: '/contest-platforms',
    image: 'pitprize',
    imageAlt: 'PitPrize contest website shown on a laptop',
    seoTitle: 'Contest & Fantasy Platform Development',
    name: 'Contest platforms',
    summary: 'Scoring, leaderboards and payouts for prediction contests.',
    headline: 'Contest software that is ready for race season',
    intro:
      'We build prediction and fantasy contest sites: entries, scoring, leaderboards and payments, plus the admin tools to run them.',
    features: [
      ['Contests and scoring', 'Entries, scoring rules, leaderboards and season calendars.'],
      ['Prizes and payments', 'Stripe payments and prize accounting you can audit.'],
      ['Admin tools', 'Manage contests, users, disputes and reports in one place.'],
    ],
    audience: 'contest operators, race series, fantasy and prediction products',
  },
  {
    path: '/inventory-systems',
    image: 'inventory',
    imageAlt: 'Example inventory screen on a laptop with a barcode scanning app on a phone',
    example: true,
    seoTitle: 'Custom Inventory Management Software',
    name: 'Inventory systems',
    summary: 'Know what you have, where it is and when to reorder.',
    headline: 'Inventory software your team will actually use',
    intro:
      'We build stock and order systems around the way your operation already works, so nobody needs a spreadsheet on the side.',
    features: [
      ['Stock tracking', 'Live counts by SKU and by location.'],
      ['Orders and alerts', 'Inbound and outbound orders, with a warning before you run out.'],
      ['Integrations', 'Connections to your warehouse, store, suppliers or existing tools.'],
    ],
    audience: 'wholesalers, distributors, multi-location retailers and online stores',
  },
  {
    path: '/cjis-booking',
    image: 'booking',
    imageAlt: 'Example staff schedule on a laptop with a visit booking screen on a phone',
    example: true,
    seoTitle: 'Booking & Public Portal Software',
    name: 'Booking and public portals',
    summary: 'Online scheduling, forms and request tracking for agencies and secure facilities.',
    headline: 'Let people book and check online, not by phone',
    intro:
      'We build scheduling and public portals for agencies and secure facilities, with CJIS requirements in mind: limited access, activity logging and careful handling of records.',
    features: [
      ['Scheduling', 'Appointments and visits, with access set by staff role.'],
      ['Audit trail', 'A log of who did what, and when.'],
      ['Forms and requests', 'Online forms, document uploads and status updates in place of paper.'],
    ],
    audience: 'public safety agencies, city and county departments, secure facilities and contractors',
  },
  {
    path: '/livestock-software',
    image: 'marblesemen',
    imageAlt: 'Marble Semen cattle genetics store shown on a laptop and a phone',
    seoTitle: 'Livestock & Cattle Genetics Software',
    name: 'Livestock software',
    summary: 'Online catalogs and herd records for breeders.',
    headline: 'Sell genetics and manage your herd without spreadsheets',
    intro:
      'We build online catalogs, buyer portals and herd records for breeders selling semen, embryos and breeding stock.',
    features: [
      ['Genetics and herd records', 'EPDs, bloodlines and inventory kept together.'],
      ['Catalogs for buyers', 'Semen and embryo listings that work properly on a phone.'],
      ['Sales and reports', 'Sale history, genetics reports and exports.'],
    ],
    audience: 'Wagyu breeders, stud farms, commercial cattle operations and sale yards',
  },
  {
    path: '/qa-testing',
    image: 'testing',
    imageAlt: 'Example test run on a laptop with a bug report beside it',
    example: true,
    seoTitle: 'Software Testing & QA Services',
    name: 'Software testing',
    summary: 'We find the bugs before your customers do.',
    headline: 'Find the bugs before your customers do',
    intro: 'We test your software before it ships, scoped to the release you have coming up.',
    features: [
      ['Exploratory testing', 'We use the product the way your customers will, and try to break it.'],
      ['Regression testing', 'A checklist you can run again before each release.'],
      ['API and login testing', 'Checks on your endpoints and sign-in, with steps to reproduce every bug.'],
    ],
  },
  {
    path: '/ai-automation',
    image: 'email',
    imageAlt: 'Diagram: incoming emails are read, sorted by type and given a drafted reply',
    seoTitle: 'AI & Workflow Automation Services',
    name: 'AI and automation',
    summary: 'Email, questions and data entry handled for your team.',
    headline: 'Take the repetitive work off your team',
    intro:
      'We automate jobs like sorting email, answering common questions and copying data between systems, with a person reviewing where it matters.',
    features: [
      ['Email and documents', 'Sort, extract, draft and send to the right person.'],
      ['Chatbots', 'Assistants that answer from your own documents and data.'],
      ['Connected systems', 'Workflows between email, CRM and databases, using n8n or custom code.'],
    ],
  },
  {
    path: '/ai-promo-videos',
    image: 'promo',
    imageAlt: 'Three example promo reels on phones, for work shoes, a coffee shop and a candle maker',
    example: true,
    seoTitle: 'AI Promo Videos & Video Ads for Small Business',
    name: 'AI Promo Videos & Ads',
    summary:
      'Scroll-stopping promo reels and video ads for your business, made with AI, delivered every week.',
    headline: 'Promo videos and ads, without a camera or an editor',
    intro:
      'You know your business needs video, but finding the time to film, edit and post every week is hard. We make the reels and ads for you with AI and deliver them ready to post.',
    features: [
      [
        'Short promo reels',
        'For Instagram, TikTok and YouTube Shorts, with animated scenes, captions, music and sound.',
      ],
      [
        'Product video ads',
        'Made from your product photos: product reveals, TikTok-style ads and a casual, filmed-on-a-phone look.',
      ],
      ['Everything around the video', 'A cover, a thumbnail and a written caption with every video.'],
      [
        'Automatic videos (optional)',
        'Add a new product or offer, and a ready-to-post video gets made from it.',
      ],
    ],
    audience: 'shops, restaurants, local services, online stores and product brands',
    steps: [
      ['Share your offer', 'Tell us what you want to promote and send a few examples you like.'],
      ['We make the videos', 'We write the script and produce the videos.'],
      ['Approve and post', 'You approve them, and we deliver files that are ready to post.'],
    ],
    videoPricing: true,
  },
]

/** Shown on the home page. The other services are covered there by client work. */
export const HOME_SERVICES = SERVICES.filter((service) =>
  ['/inventory-systems', '/cjis-booking', '/ai-automation', '/qa-testing', '/ai-promo-videos'].includes(service.path),
)
