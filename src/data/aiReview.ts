/** The free AI review: a 30-minute call, then a short written list. */
export const AI_REVIEW_PATH = '/ai-consulting'
/** Opens the booking form with the AI review already chosen. */
export const AI_REVIEW_BOOK_PATH = '/book?for=ai-review'
export const AI_REVIEW_CTA = 'Book a free AI review'
/** The answer on the form. It appears in the booking and message emails. */
export const AI_REVIEW_NEED = 'Find where AI can help my business'

export const AI_REVIEW_STEPS = [
  ['Show us a normal week', 'On a free 30-minute video call, walk us through how the work gets done today.'],
  ['Get a short written list', "After the call we send up to three places where AI could help, and tell you where it isn't worth it."],
  ['Decide in your own time', 'Want one of them built? You get a written quote first. If not, the list is still yours.'],
] as const

export const AI_REVIEW_PRICING = [
  ['The review is free', 'The call and the written list cost nothing, and there is no obligation.'],
  ['Written quote', 'If you want something built, you see the full price before any work starts.'],
  ['Running costs', 'Many AI tools charge by use. We estimate the monthly cost before you decide.'],
  ['Start small', 'Begin with one job, see if it helps, then add the next.'],
] as const

/** A made-up business, always labelled as an example. */
export const AI_REVIEW_EXAMPLE = {
  business: 'A 12-person plumbing company',
  rows: [
    { verdict: 'Start here', tone: 'yes', job: 'Quote requests that arrive after hours', advice: 'AI drafts a reply. The office approves it in the morning.' },
    { verdict: 'Next', tone: 'yes', job: 'Typing supplier bills into the accounts', advice: 'AI reads each bill. A person checks the totals.' },
    { verdict: 'No AI needed', tone: 'plain', job: 'Appointment reminders', advice: 'A simple automatic text does the job and costs less.' },
    { verdict: 'Skip', tone: 'no', job: 'Diagnosing leaks from photos', advice: 'Too easy to get wrong. Keep this with your plumbers.' },
  ],
} as const
