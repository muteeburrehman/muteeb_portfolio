import { VIDEO_STYLES } from './videoPricing'

export const FAQ = [
  [
    'What happens in the free consultation?',
    "It's a 30-minute video call. You show us how things work today and what's getting in the way. By the end, you'll know whether we can help and what the next step is.",
  ],
  [
    'What is the free AI review?',
    "A 30-minute video call where you show us how your business runs. Afterwards we send a short written list of up to three places where AI could help, and tell you where it isn't worth it.",
  ],
  [
    'How much does custom software cost?',
    'It depends on what you need built. After the consultation you get a written quote, so you know the price before you commit. If the full project is too much for now, we can start with the most important part.',
  ],
  [
    'How much does a promo video cost?',
    `Videos of up to 30 seconds start ${VIDEO_STYLES[0].price.toLowerCase()}. The price depends on the style, and the AI promo videos page shows what is included.`,
  ],
  [
    'Can it connect to the software we already use?',
    'Usually, yes. Most of what we build connects to something: payment providers, email, a CRM, a warehouse system or an existing database.',
  ],
  [
    'Do you look after it once it launches?',
    'Yes. We support, monitor and improve the software after it goes live.',
  ],
  [
    'Do we have to be in New Mexico?',
    'No. We are based in Albuquerque and work with clients remotely.',
  ],
  [
    'What do you build with?',
    'Mostly React, Python, Django and PostgreSQL, hosted on AWS. For automation we use n8n and AI models such as OpenAI and Claude.',
  ],
] as const
