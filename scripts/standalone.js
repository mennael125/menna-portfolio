import { build } from 'vite'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { extname } from 'node:path'

const types = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.pdf': 'application/pdf', '.woff2': 'font/woff2' }
const encode = (name, bytes) => 'data:' + types[extname(name)] + ';base64,' + Buffer.from(bytes).toString('base64')

// This export is separate so the full-size deployment keeps its lazy chunks.
const { output } = await build({
  mode: 'standalone',
  build: {
    write: false,
    cssCodeSplit: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
const media = {}
for (const name of await readdir('public', { recursive: true })) {
  if (types[extname(name)]) {
    media['/' + name.replaceAll('\\', '/')] = encode(name, await readFile('public/' + name))
  }
}
const script = output.find(file => file.type === 'chunk').code
let css = output.find(file => file.fileName.endsWith('.css')).source
for (const { fileName, source } of output) {
  if (fileName.endsWith('.woff2')) css = css.replaceAll('/' + fileName, encode(fileName, source))
}
css = css.replaceAll('/images/silk.svg', media['/images/silk.svg'])
const notices = await readFile('public/third-party-notices.txt', 'utf8')
const initialize = `
  window.portfolioMedia = ${JSON.stringify(media)}
  for (const [path, data] of Object.entries(window.portfolioMedia)) {
    if (!path.endsWith('.pdf')) continue
    const raw = atob(data.split(',')[1])
    const bytes = Uint8Array.from(raw, c => c.charCodeAt(0))
    window.portfolioMedia[path] = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  }
`
const html = (await readFile('index.html', 'utf8'))
  .replace(/<link rel="preload"[^>]+>/g, '')
  .replace('/monogram.svg', media['/monogram.svg'])
  .replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript>Enable JavaScript to view this portfolio.</noscript>')
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(/<script type="module"[^>]+><\/script>/, () =>
    '<script type="module">' + initialize + script.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace('</html>', () => '<!--\n' + notices.replaceAll('--', '—') + '\n-->\n</html>')
await writeFile('menna-portfolio.html', html)
