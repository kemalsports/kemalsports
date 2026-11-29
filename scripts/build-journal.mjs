// Builds the Trip Journal as static pages in /public, plus the homepage strip, sitemap and llms.txt section.
// Run: node scripts/build-journal.mjs
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { posts, WA_BASE } from './journal-posts.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const SITE = 'https://kemalsports.com'
const AUTHOR = { '@type': 'Person', name: 'Kemal Palevi', url: `${SITE}/`, sameAs: ['https://www.youtube.com/@KemalPaleviTV', 'https://www.instagram.com/kemalpalevi', 'https://www.tiktok.com/@kemalpalevi'] }
const PUBLISHER = { '@type': 'Organization', name: 'Kemal Sports', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/img/logo.png` } }

const L = {
  en: {
    lang: 'en', locale: 'en_US', home: '/', base: '/journal', name: 'Journal', other: 'id',
    navLabel: 'Main', skip: 'Skip to content', brandLabel: 'Kemal Sports, home', langLabel: 'Language',
    nav: [['/#podcasts', 'Podcasts'], ['/#trips', 'Trips'], ['/#media', 'Work with us'], ['/#contact', 'Contact']],
    book: ['Book a trip', 'Hi Avi, I want to book a Kemal Sports trip.'],
    indexTitle: 'Trip Journal: Football & F1 Trip Guides from Indonesia | Kemal Sports',
    indexDesc: 'Match-day guides, F1 trip diaries and straight answers on tickets, visas and costs for Indonesian fans travelling to watch live sport, written by Kemal Palevi.',
    eyebrow: 'Kemal Sports · Trip Journal', h1: ['Trip', 'Journal'],
    lede: 'Stories from the stands, match-day guides and answers to the questions fans send us every week.',
    read: 'Read the story', short: 'The short answer', by: 'By', updated: 'Updated', faq: 'Questions fans ask',
    trip: 'The trip', past: 'Want in on the next one?', bookCta: 'Book on WhatsApp', askCta: 'Ask on WhatsApp', allTrips: 'See all trips',
    more: 'More from the journal', stripEyebrow: 'Trip Journal', stripTitle: 'Stories from the stands', stripAll: 'Read the journal',
    crumbsHome: 'Home', footBig: 'See you at the stadium.', copy: '© 2026 Kemal Sports · Kemal Palevi', maps: 'Open in Google Maps',
  },
  id: {
    lang: 'id', locale: 'id_ID', home: '/id', base: '/id/jurnal', name: 'Jurnal', other: 'en',
    navLabel: 'Utama', skip: 'Langsung ke konten', brandLabel: 'Kemal Sports, beranda', langLabel: 'Bahasa',
    nav: [['/id#podcasts', 'Podcast'], ['/id#trips', 'Trip'], ['/id#media', 'Kerja sama'], ['/id#contact', 'Kontak']],
    book: ['Booking trip', 'Halo Avi, saya mau booking trip Kemal Sports.'],
    indexTitle: 'Jurnal Trip: Panduan Nonton Bola & F1 dari Indonesia | Kemal Sports',
    indexDesc: 'Panduan hari pertandingan, catatan trip F1, dan jawaban langsung soal tiket, visa dan biaya untuk fans Indonesia yang mau nonton olahraga secara langsung, ditulis Kemal Palevi.',
    eyebrow: 'Kemal Sports · Jurnal Trip', h1: ['Jurnal', 'Trip'],
    lede: 'Cerita dari tribun, panduan hari pertandingan, dan jawaban untuk pertanyaan yang fans kirim ke kami setiap minggu.',
    read: 'Baca ceritanya', short: 'Jawaban singkat', by: 'Oleh', updated: 'Diperbarui', faq: 'Pertanyaan fans',
    trip: 'Tripnya', past: 'Mau ikut yang berikutnya?', bookCta: 'Booking via WhatsApp', askCta: 'Tanya via WhatsApp', allTrips: 'Lihat semua trip',
    more: 'Cerita lain di jurnal', stripEyebrow: 'Jurnal Trip', stripTitle: 'Cerita dari tribun', stripAll: 'Baca jurnalnya',
    crumbsHome: 'Beranda', footBig: 'Sampai ketemu di stadion.', copy: '© 2026 Kemal Sports · Kemal Palevi', maps: 'Buka di Google Maps',
  },
}

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
}
const fmtDate = (iso, lang) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[lang][m - 1]} ${y}` }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const wa = (text) => WA_BASE + encodeURIComponent(text)
const postUrl = (lang, p) => `${L[lang].base}/${p[lang].slug}`
const ld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')}\n</script>`

function head({ lang, title, description, path, altPath, image, imageAlt, type, schema }) {
  const t = L[lang]
  const enPath = lang === 'en' ? path : altPath
  const idPath = lang === 'id' ? path : altPath
  const img = image ? SITE + image.src : `${SITE}/img/og-image.png`
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="en" href="${SITE}${enPath}">
<link rel="alternate" hreflang="id" href="${SITE}${idPath}">
<link rel="alternate" hreflang="x-default" href="${SITE}${enPath}">
<meta name="author" content="Kemal Palevi">
<meta name="theme-color" content="#EE7DAC">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Kemal Sports">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${L[t.other].locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${img}">
${image ? `<meta property="og:image:width" content="${image.width}">\n<meta property="og:image:height" content="${image.height}">\n` : ''}<meta property="og:image:alt" content="${esc(imageAlt || 'Kemal Sports logo')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${img}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,700;1,800;1,900&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
<link rel="stylesheet" href="/css/journal.css">
${schema.map(ld).join('\n')}
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>
</head>
<body>
${nav(lang, altPath)}
<main id="main">`
}

function nav(lang, altPath) {
  const t = L[lang]
  const enHref = lang === 'en' ? null : altPath
  const idHref = lang === 'id' ? null : altPath
  const langLinks = lang === 'en'
    ? `<a href="/journal" aria-current="true" hreflang="en">EN</a><a href="${idHref}" hreflang="id" lang="id">ID</a>`
    : `<a href="${enHref}" hreflang="en" lang="en">EN</a><a href="/id/jurnal" aria-current="true" hreflang="id">ID</a>`
  return `<nav class="nav" aria-label="${t.navLabel}">
  <div class="wrap">
    <a class="skip" href="#main">${t.skip}</a>
    <a class="brand" href="${t.home}" aria-label="${t.brandLabel}"><img src="/img/logo.png" alt="Kemal Sports" width="70" height="48"></a>
    <ul>
${t.nav.map(([h, n]) => `      <li><a href="${h}">${n}</a></li>`).join('\n')}
      <li><a href="${t.base}" aria-current="page">${t.name}</a></li>
    </ul>
    <div class="lang" aria-label="${t.langLabel}">${langLinks}</div>
    <a class="btn btn-pink" href="${wa(t.book[1])}">${t.book[0]}</a>
  </div>
</nav>`
}

function foot(lang) {
  const t = L[lang]
  return `</main>
<footer>
  <div class="wrap">
    <div class="foot-left">
      <p class="big">${t.footBig}</p>
      <address class="office">
        <span class="office-label">Kemal Sports HQ</span>
        Jl. Kemang Timur VII No. 6, Bangka, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Jl.+Kemang+Timur+VII+No.+6+Bangka+Mampang+Prapatan+Jakarta+Selatan+12730">${t.maps}</a>
      </address>
    </div>
    <div class="foot-right"><span class="foot-logo"><img src="/img/logo.png" alt="Kemal Sports" width="105" height="72" loading="lazy" decoding="async"></span><small>${t.copy}</small></div>
  </div>
</footer>
</body>
</html>
`
}

function card(lang, p, { eager = false, level = 'h2' } = {}) {
  const c = p[lang]
  return `<li class="j-item">
  <a class="j-link" href="${postUrl(lang, p)}">
    <img src="${p.image.src}" alt="" width="${p.image.width}" height="${p.image.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <div class="j-text">
      <p class="eyebrow">${esc(c.category)} · <time datetime="${p.published}">${fmtDate(p.published, lang)}</time></p>
      <${level}>${esc(c.title)}</${level}>
      <p>${esc(c.dek)}</p>
      <span class="j-more" aria-hidden="true">${L[lang].read}</span>
    </div>
  </a>
</li>`
}

function crumbs(lang, items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map(([href, name], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`))
    .join('')}</ol></nav>`
}

const crumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + href })),
})

function indexPage(lang) {
  const t = L[lang]
  const other = L[t.other]
  const trail = [[t.home, t.crumbsHome], [t.base, t.name]]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `Kemal Sports ${t.name}`,
      url: SITE + t.base,
      inLanguage: lang,
      description: t.indexDesc,
      author: AUTHOR,
      publisher: PUBLISHER,
      blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p[lang].title, url: SITE + postUrl(lang, p), datePublished: p.published, image: SITE + p.image.src })),
    },
    crumbSchema(trail),
  ]
  return (
    head({ lang, title: t.indexTitle, description: t.indexDesc, path: t.base, altPath: other.base, type: 'website', schema }) +
    `
<header class="j-hero">
  <div class="bars" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap">
    ${crumbs(lang, trail)}
    <p class="eyebrow">${t.eyebrow}</p>
    <h1>${t.h1[0]} <em>${t.h1[1]}</em></h1>
    <p class="lede">${t.lede}</p>
  </div>
</header>
<section aria-label="${t.name}">
  <div class="wrap" style="display:block;padding-top:48px;padding-bottom:80px">
    <ul class="j-list">
${posts.map((p, i) => card(lang, p, { eager: i === 0 })).join('\n')}
    </ul>
  </div>
</section>
` + foot(lang)
  )
}

function postPage(lang, p, i) {
  const t = L[lang]
  const c = p[lang]
  const path = postUrl(lang, p)
  const altPath = postUrl(t.other, p)
  const trail = [[t.home, t.crumbsHome], [t.base, t.name], [path, c.short]]
  const others = posts.filter((x) => x !== p).slice(0, 2)
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: c.title,
      description: c.description,
      abstract: strip(c.answer),
      image: { '@type': 'ImageObject', url: SITE + p.image.src, width: p.image.width, height: p.image.height },
      datePublished: p.published,
      dateModified: p.updated,
      inLanguage: lang,
      articleSection: c.category,
      mainEntityOfPage: SITE + path,
      url: SITE + path,
      author: AUTHOR,
      publisher: PUBLISHER,
      about: [{ '@type': 'Thing', name: c.trip.name }, { '@type': 'Place', name: c.trip.venue }],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.post-head h1', '.answer'] },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    crumbSchema(trail),
  ]
  const ctaLabel = c.trip.price ? t.bookCta : t.askCta
  return (
    head({ lang, title: c.seoTitle, description: c.description, path, altPath, image: p.image, imageAlt: c.imageAlt, type: 'article', schema }) +
    `
<article>
  <header class="j-wrap post-head">
    ${crumbs(lang, trail)}
    <p class="eyebrow">${esc(c.category)}</p>
    <h1>${esc(c.title)}</h1>
    <p class="dek">${esc(c.dek)}</p>
    <p class="byline">${t.by} <a href="${t.home}">Kemal Palevi</a> · <time datetime="${p.published}">${fmtDate(p.published, lang)}</time>${p.updated !== p.published ? ` · ${t.updated} <time datetime="${p.updated}">${fmtDate(p.updated, lang)}</time>` : ''}</p>
  </header>
  <figure class="post-hero">
    <img src="${p.image.src}" alt="${esc(c.imageAlt)}" width="${p.image.width}" height="${p.image.height}" fetchpriority="high" decoding="async">
    <figcaption>${esc(c.caption)}</figcaption>
  </figure>
  <div class="j-wrap post-body">
    <section class="answer dark" aria-labelledby="short-${i}">
      <p class="eyebrow" id="short-${i}">${t.short}</p>
      <p>${c.answer}</p>
    </section>
${c.body.trim()}
    <aside class="stub" aria-label="${t.trip}">
      <div class="stub-info">
        <p class="eyebrow">${esc(c.trip.comp)} · ${esc(c.trip.date)}</p>
        <h3>${esc(c.trip.name)}</h3>
        <p>${esc(c.trip.venue)}</p>
        <p class="stub-price">${esc(c.trip.price || c.trip.note || t.past)}</p>
      </div>
      <div class="stub-ctas">
        <a class="btn btn-pink" href="${wa(c.trip.wa)}">${ctaLabel}</a>
        <a class="btn btn-ink" href="${t.home}#trips">${t.allTrips}</a>
      </div>
    </aside>
    <section class="faq" aria-labelledby="faq-${i}">
      <h2 id="faq-${i}">${t.faq}</h2>
${c.faq.map((f) => `      <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
    </section>
    <p class="signoff">${esc(c.signoff)}</p>
  </div>
</article>
<section class="j-next" aria-labelledby="more-${i}">
  <div class="j-wrap">
    <div class="sec-head"><h2 id="more-${i}">${t.more}</h2></div>
    <ul class="j-list">
${others.map((x) => card(lang, x, { level: 'h3' })).join('\n')}
    </ul>
  </div>
</section>
` + foot(lang)
  )
}

function write(rel, html) {
  const file = join(ROOT, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

function replaceBlock(file, start, end, content, fallbackBefore) {
  let src = readFileSync(file, 'utf8')
  const block = `${start}\n${content}\n${end}`
  if (src.includes(start)) src = src.replace(new RegExp(`${start}[\\s\\S]*?${end}`), () => block)
  else if (fallbackBefore && src.includes(fallbackBefore)) src = src.replace(fallbackBefore, () => `${block}\n${fallbackBefore}`)
  else src = src.trimEnd() + `\n\n${block}\n`
  writeFileSync(file, src)
}

function homeStrip(lang) {
  const t = L[lang]
  return `<link rel="stylesheet" href="/css/journal.css">
<section id="journal" aria-labelledby="h-journal">
  <div class="wrap" style="display:block;padding-top:80px;padding-bottom:80px">
    <div class="sec-head">
      <p class="eyebrow">${t.stripEyebrow}</p>
      <h2 id="h-journal">${t.stripTitle}</h2>
    </div>
    <ul class="j-list">
${posts.slice(0, 3).map((p) => card(lang, p, { level: 'h3' })).join('\n')}
    </ul>
    <p style="margin-top:32px"><a class="btn btn-ink" href="${t.base}">${t.stripAll}</a></p>
  </div>
</section>`
}

function sitemap() {
  const pair = (enPath, idPath, lastmod, image) =>
    [enPath, idPath]
      .map(
        (loc) => `  <url>
    <loc>${SITE}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${enPath}"/>
    <xhtml:link rel="alternate" hreflang="id" href="${SITE}${idPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${enPath}"/>
    <image:image><image:loc>${SITE}${image}</image:loc></image:image>
  </url>`,
      )
      .join('\n')
  const latest = posts.map((p) => p.updated).sort().at(-1)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pair('/', '/id', latest, '/img/og-image.png')}
${pair('/journal', '/id/jurnal', latest, posts[0].image.src)}
${posts.map((p) => pair(postUrl('en', p), postUrl('id', p), p.updated, p.image.src)).join('\n')}
</urlset>
`
}

function llms() {
  return [
    '## Trip Journal (articles by Kemal Palevi)',
    ...posts.map((p) => `- [${p.en.title}](${SITE}${postUrl('en', p)}): ${strip(p.en.answer)} Indonesian: ${SITE}${postUrl('id', p)}`),
  ].join('\n')
}

rmSync(join(ROOT, 'journal'), { recursive: true, force: true })
rmSync(join(ROOT, 'id', 'jurnal'), { recursive: true, force: true })
for (const lang of ['en', 'id']) {
  const base = L[lang].base.slice(1)
  write(`${base}/index.html`, indexPage(lang))
  posts.forEach((p, i) => write(`${base}/${p[lang].slug}/index.html`, postPage(lang, p, i)))
}
replaceBlock(join(ROOT, 'index.html'), '<!-- journal:start -->', '<!-- journal:end -->', homeStrip('en'), '<section id="contact"')
replaceBlock(join(ROOT, 'id', 'index.html'), '<!-- journal:start -->', '<!-- journal:end -->', homeStrip('id'), '<section id="contact"')
replaceBlock(join(ROOT, 'llms.txt'), '<!-- journal:start -->', '<!-- journal:end -->', llms())
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap())
console.log(`Built ${posts.length} posts × 2 languages, index pages, homepage strips, sitemap and llms.txt.`)
