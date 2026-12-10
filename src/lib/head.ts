import { metaFor, SITE_URL } from '../data/seo'

/** Keeps the document head right when the visitor moves between pages. */
export function applyHead(path: string) {
  const { title, description, noindex } = metaFor(path)
  const url = SITE_URL + path
  const set = (selector: string, attr: string, value: string) =>
    document.querySelector(selector)?.setAttribute(attr, value)

  document.title = title
  set('meta[name="description"]', 'content', description)
  set('meta[name="robots"]', 'content', noindex ? 'noindex' : 'index, follow')
  set('meta[property="og:title"]', 'content', title)
  set('meta[property="og:description"]', 'content', description)
  set('meta[property="og:url"]', 'content', url)
  set('link[rel="canonical"]', 'href', url)
}
