/**
 * Prices and terms on /ai-promo-videos. This is the only place they are written, so change them here.
 * "From" prices are for one vertical video of up to 30 seconds.
 */
export const VIDEO_STYLES = [
  {
    name: 'App and screen animation',
    price: 'From $350',
    text: 'Simple figures, moving text and an app or website shown working.',
    why: 'The lowest price, because most scenes are built from simple shapes and screens.',
    video: 'barbershop.mp4',
    poster: 'barbershop.webp',
    title: 'Barbershop: join the line from your phone',
  },
  {
    name: 'Illustrated scenes',
    price: 'From $450',
    text: 'Drawn places and objects that tell a short before-and-after story.',
    why: 'Costs more because each location is drawn for your business.',
    video: 'hvac.mp4',
    poster: 'hvac.webp',
    title: 'Heating and cooling: a 2 AM call, answered',
  },
  {
    name: 'Character story',
    price: 'From $550',
    text: 'One character your customers will recognize, followed from problem to solution.',
    why: 'The highest price, because we design the character and draw every pose and expression.',
    video: 'clinic.mp4',
    poster: 'clinic.webp',
    title: 'Dental clinic: every call answered',
  },
] as const

export const VIDEO_TERMS = [
  [
    'Included in every video',
    [
      'Script and scene plan',
      'AI voiceover, captions, music and sound effects',
      'Cover image and a written post caption',
      'Two rounds of changes',
      'Full HD vertical file for Instagram, TikTok and YouTube Shorts',
    ],
  ],
  [
    'Not included',
    [
      'The money you spend on running ads',
      'Posting for you or managing ad campaigns',
      'Filming, paid actors or human voice artists',
      'Extra languages, lengths or shapes (we quote these first)',
    ],
  ],
  [
    'What we need from you',
    [
      'Your logo and brand colors',
      'The offer or product you want to promote',
      'Photos of your product, if it appears in the video',
      'Two or three videos you like',
      'One person who can approve the script and the video',
    ],
  ],
] as const

export const VIDEO_PACKAGES = [
  ['Starter', 'From $1,200 a month', '4 reels a month', 'A new reel for every week.'],
  ['Growth', 'From $2,900 a month', '8 reels + 1 ad set a month', 'Post twice a week, with a set of video ads to run alongside.'],
  ['Launch', 'From $950 one time', '1 ad set', 'Video ads for a single product launch.'],
] as const

export const VIDEO_NOTES = [
  'An ad set is three video ads for the same offer, so you can see which one works best. Package prices are for app and screen animation; other styles cost more.',
  'All videos are AI-assisted. We only use footage, logos and faces you own or approve.',
] as const
