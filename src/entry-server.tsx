/* eslint-disable react-refresh/only-export-components -- build-time only, never hot reloaded */
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { imageFor, jsonLdFor, metaFor, PRERENDER_PATHS, SITE_URL } from './data/seo'
import { siteKnowledge } from './data/siteKnowledge'

export { PRERENDER_PATHS, SITE_URL, metaFor, siteKnowledge }

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export function renderHead(path: string) {
  const { title, description, noindex } = metaFor(path)
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  const url = SITE_URL + path
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdFor(path) })
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <meta name="robots" content="${noindex ? 'noindex' : 'index, follow'}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Muteeb Labs" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${imageFor(path)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${jsonLd.replace(/</g, '\\u003c')}</script>`
}

export async function renderBody(path: string) {
  const { prelude } = await prerender(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
    { progressiveChunkSize: Infinity },
  )
  return new Response(prelude).text()
}
