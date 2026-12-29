// Writes the site's full text into dist/index.html so search engines and AI crawlers
// that do not run JavaScript can read it. Runs as the last step of `npm run build`.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const PAGE = 'dist/index.html'
const EMPTY_ROOT = '<div id="root"></div>'

const { render } = await import('../dist-ssr/entry-server.js')
const page = readFileSync(PAGE, 'utf8')
if (!page.includes(EMPTY_ROOT)) throw new Error(`prerender: ${EMPTY_ROOT} not found in ${PAGE}`)

const html = render()
if (!html.includes('<h1')) throw new Error('prerender: the rendered page has no main heading')

// A function replacement keeps prices like $1,000 from being read as replacement patterns.
writeFileSync(PAGE, page.replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: wrote ${html.length} characters into ${PAGE}`)
