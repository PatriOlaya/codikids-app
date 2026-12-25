import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { origin, pages, learningRoutes, newCourses } from '../src/marketing/content.js'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
for (const [path, page] of Object.entries(pages)) {
  const html = await readFile(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8')
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path + ': one H1')
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1)
  assert.ok(html.includes(`href="${origin}${path}"`), path + ': canonical')
  assert.ok(html.includes(page.title.replaceAll('&', '&amp;')), path + ': title')
  assert.ok(!html.includes('cercia.co'))
  assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`))
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.ok(schema['@graph'].some(x => x['@type'] === 'WebPage'))
  if (path.includes('/blog/')) assert.ok(schema['@graph'].some(x => x['@type'] === 'BlogPosting'))
  if (path === '/curso-scratch-para-ninos') assert.equal(schema['@graph'].filter(x => x['@type'] === 'Course').length, 3)
  if (path === '/' || path === '/programacion-para-ninos-ibague') {
    for (const route of learningRoutes) assert.ok(html.includes('href="' + route.path + '"'), path + ': missing route ' + route.path)
  }
  if (newCourses.some(course => course.path === path)) assert.ok(schema['@graph'].some(item => item['@type'] === 'Course'))
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    if (href.startsWith('/images/')) { assert.ok((await readFile('dist' + href)).length > 0, path + ': missing image ' + href); continue }
    if (href === '/entrar' || href.startsWith('/assets/') || href.endsWith('.svg')) continue
    assert.ok(pages[href], path + ': broken internal link ' + href)
  }
}
assert.ok((await readFile('dist/app.html', 'utf8')).includes('noindex, nofollow'))
assert.ok((await readFile('dist/404.html', 'utf8')).includes('noindex, follow'))
console.log('SEO checks passed: ' + Object.keys(pages).length + ' routes, metadata, schema, sitemap, links, private shell and 404.')

const gdPath = '/curso-gdevelop-para-ninos'
const gd = newCourses.find(course => course.path === gdPath)
assert.equal(gd.topics.length, 8)
const gdHtml = await readFile('dist' + gdPath + '/index.html', 'utf8')
for (const term of ['Lógica y videojuegos 2D', '8 clases individuales', 'no', 'JavaScript', 'No necesitas haber cursado Scratch', 'GAME%20DEV']) assert.ok(gdHtml.includes(term), 'GDevelop page missing ' + term)
const home = await readFile('dist/index.html', 'utf8')
assert.ok(home.includes('4 de') || home.includes('de 4:'), 'home has four route slides')
assert.ok(home.includes('Ver nueva ruta · game dev'))
const vercel = JSON.parse(await readFile('vercel.json', 'utf8'))
assert.ok(vercel.rewrites.some(r => r.source === gdPath && r.destination === gdPath + '/index.html'))
console.log('Game Dev course, keyword, carousel and public rewrite verified.')

const intlPath = '/programacion-para-ninos-internacional'
const intlHtml = await readFile('dist' + intlPath + '/index.html', 'utf8')
assert.ok(home.includes('href="' + intlPath + '"'), 'homepage links to international page')
assert.ok(home.includes('href="/programacion-para-ninos-ibague"'), 'Colombia local page preserved')
assert.ok(intlHtml.includes('lang="es"'), 'international HTML in Spanish')
assert.ok(intlHtml.includes('href="#paises"'), 'country selector CTA')
for (const country of ['México', 'Panamá', 'Estados Unidos']) {
  assert.ok(intlHtml.includes(country), 'international page missing ' + country)
  assert.ok(intlHtml.includes(encodeURIComponent('Hola, escribo desde ' + country + '.')), 'country-prefilled WhatsApp missing ' + country)
}
assert.ok(intlHtml.includes('45 minutos por clase') && intlHtml.includes('8 clases por nivel de Scratch y Game Dev Lab'))
assert.ok(vercel.rewrites.some(r => r.source === intlPath && r.destination === intlPath + '/index.html'))
console.log('International page metadata, routing, country CTAs and local page preservation verified.')

for (const term of ['/images/codi-2027.webp', 'guia-codi', '¿Por dónde empezamos?', 'Nunca ha programado', 'Ya ha usado Scratch', 'Quiere fortalecer su lógica', 'aria-controls="m-primary-nav"']) assert.ok(home.includes(term), '2027 homepage missing ' + term)
assert.ok(home.includes('href="/entrar"'), 'student access preserved')
assert.ok((await readFile('dist/images/codi-2027.webp')).length > 1000, 'Codi illustration copied')
assert.ok((await readFile('dist/images/codi-icon.png')).length > 1000, 'Codi icon copied')
console.log('CODIKIDS 2027 identity, Codi guide, navigation and student access verified.')

assert.ok(home.includes('Woody al rescate'), 'real student sample listed')
assert.ok(home.includes('/scratch/player.html?proyecto=derek'), 'real student sample player link')
assert.ok((await readFile('dist/scratch/Woody_al_rescate_demo.sb3')).length > 1000, 'real sample project included')
assert.ok((await readFile('dist/scratch/previews/woody-demo-cover.webp')).length > 1000, 'real student sample preview included')
const publicPlayer=await readFile('dist/scratch/player.html', 'utf8')
assert.ok(publicPlayer.includes("derek:'Woody_al_rescate_demo.sb3'") && publicPlayer.includes("if(playOnly){download.remove()"), 'student sample play only')
console.log('Real student sample, player route, preview and no download control verified.')

assert.ok(home.includes('/og-codikids-2027.jpg'), '2027 social sharing image referenced')
assert.ok((await readFile('dist/og-codikids-2027.jpg')).length > 1000, '2027 social image copied')
