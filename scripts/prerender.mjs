// Writes every public page to static HTML so visitors and search engines get real content
// on the first response. Runs after the client and SSR builds (see "build" in package.json).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { PRERENDER_PATHS, SITE_URL, metaFor, renderBody, renderHead, siteKnowledge } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

// Put the stylesheet inside each page, so text can appear without waiting for a second request.
const CSS_LINK = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/
const cssFile = template.match(CSS_LINK)?.[1]
if (!cssFile) throw new Error('dist/index.html has no stylesheet link')
const css = (await readFile(`dist${cssFile}`, 'utf8')).replaceAll('</style', '<\\/style')

const HEAD = /<!--seo-->[\s\S]*<!--\/seo-->/
if (!HEAD.test(template)) throw new Error('index.html is missing the <!--seo--> block')

async function write(path, file) {
  const body = await renderBody(path)
  const html = template
    .replace(HEAD, () => renderHead(path))
    .replace(CSS_LINK, () => `<style>${css}</style>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${body}</div>`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

// Empty shell for the admin area, which is not pre-rendered.
await writeFile(
  'dist/app.html',
  template.replace(HEAD, '<title>Admin | Muteeb Labs</title><meta name="robots" content="noindex" />'),
)

for (const path of PRERENDER_PATHS) {
  await write(path, path === '/' ? 'dist/index.html' : `dist${path}.html`)
}
await write('/404', 'dist/404.html')

const urls = PRERENDER_PATHS.filter((path) => !metaFor(path).noindex)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>
`,
)
// What the chat assistant knows. Commit this file when it changes: the API image is built from it.
await mkdir('backend/data', { recursive: true })
await writeFile('backend/data/site_knowledge.json', `${JSON.stringify(siteKnowledge(), null, 1)}\n`)
await rm('dist-ssr', { recursive: true })
console.log(`Pre-rendered ${PRERENDER_PATHS.length + 1} pages`)
