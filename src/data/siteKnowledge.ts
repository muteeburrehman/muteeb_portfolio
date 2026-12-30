import { AI_REVIEW_PRICING } from './aiReview'
import { FAQ } from './faq'
import { CASE_STUDIES, EMAIL, LEGAL_ADDRESS_LINES, LEGAL_ENTITY, NAME, REPLY_TIME, WORK, type WorkId } from './portfolio'
import { SERVICES, SOFTWARE_PRICING } from './services'
import { VIDEO_NOTES, VIDEO_PACKAGES, VIDEO_STYLES, VIDEO_TERMS } from './videoPricing'

/**
 * Everything the chat assistant is allowed to know. `npm run build` writes it to
 * backend/data/site_knowledge.json, so the assistant always matches the website.
 */
export function siteKnowledge() {
  return {
    company: {
      name: LEGAL_ENTITY,
      address: LEGAL_ADDRESS_LINES.join(', '),
      founder: NAME,
      email: EMAIL,
      replies: REPLY_TIME,
    },
    services: SERVICES.map(({ path, name, summary, intro, features, audience, steps, faq, aiReview, videoPricing }) => ({
      path,
      name,
      summary,
      intro,
      features,
      audience,
      steps,
      faq,
      pricing: videoPricing
        ? {
            styles: VIDEO_STYLES.map((style) => [style.name, style.price, style.text]),
            packages: VIDEO_PACKAGES,
            terms: VIDEO_TERMS,
            notes: VIDEO_NOTES,
          }
        : aiReview
          ? AI_REVIEW_PRICING
          : SOFTWARE_PRICING,
    })),
    clientWork: (Object.keys(WORK) as WorkId[]).map((id) => ({
      path: WORK[id].caseStudy,
      name: `${WORK[id].name} case study`,
      summary: WORK[id].summary,
      delivered: CASE_STUDIES[id].delivered,
      results: CASE_STUDIES[id].results,
    })),
    questions: FAQ,
  }
}
