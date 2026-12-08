// Builds /f1-2027 (EN) and /id/f1-2027 (ID) from scripts/f1-2027-races.mjs.
// Run: node scripts/build-f1-2027.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { races } from './f1-2027-races.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const SITE = 'https://kemalsports.com'
const WA = 'https://wa.me/6281918181840?text='

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const L = {
  en: {
    lang: 'en', path: '/f1-2027', other: '/id/f1-2027', home: '/',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    rp: (jt) => 'Rp ' + Math.round(jt * 1e6).toLocaleString('en-US'),
    rpShort: (jt) => 'Rp ' + String(jt).replace('.', '.') + 'M',
    title: 'F1 2027 Trips from Indonesia: 11 Grand Prix | Kemal Sports',
    desc: 'Kemal Sports F1 2027 trips from Jakarta: Jeddah, Melbourne, Suzuka, Portimão, Silverstone, Spielberg, Spa, Budapest, Monza, Baku and Singapore. All-in packages from Rp 27M.',
    eyebrow: 'Kemal Sports Travel · Formula 1 2027',
    h1: 'F1 2027: pick your race.',
    dek: '11 Grand Prix trips from Jakarta, March to October 2027. Flights, accommodation, F1 tickets and a tour leader in one package. Tap a race to see seats, prices and the day-by-day plan.',
    stats: [['11', 'Grand Prix'], ['Mar – Oct', '2027 season'], ['Rp 27M', 'lowest package']],
    calendar: 'The calendar', round: 'Round', race: 'Race', from: 'From',
    before: 'Before the summer break', after: 'After the summer break',
    sprint: 'Sprint', raceWk: 'Race weekend', trip: 'Trip',
    seats: 'Seat options · per person, all-in', plan: 'Day by day', incl: 'Included', excl: 'Not included',
    labels: { dep: 'Departure', ret: 'Return', addon: 'Add-on', sunday: 'Sunday only' },
    day: 'Day', open: 'See seats & itinerary', book: 'Book this race',
    bookText: (r) => `Hi Avi, I want to book the F1 2027 ${r.gp} trip (${r.city}).`,
    note: 'Itinerary may change with the official F1 timetable. Prices per person; seats limited per race.',
    ctaH: 'Not sure which race?', ctaP: 'Tell Avi your budget and dates. Every package can be paid in stages: DP 80%, 50% or 30%, or a custom plan.',
    ctaBtn: 'Ask Avi on WhatsApp', ctaText: 'Hi Avi, I want to ask about the F1 2027 trips.',
    payLink: 'See payment plans', back: 'All Kemal Sports trips',
    nav: [['/#podcasts', 'Podcasts'], ['/#trips', 'Trips'], ['/#media', 'Work with us'], ['/#contact', 'Contact'], ['/journal', 'Journal']],
    navLabel: 'Main', skip: 'Skip to content', brand: 'Kemal Sports, home', langLabel: 'Language',
    bookNav: 'Book a trip', bookNavText: 'Hi Avi, I want to book a Kemal Sports trip.',
    crumbs: ['Home', 'Trips', 'F1 2027'],
    footBig: 'See you at the stadium.', hq: 'Kemal Sports HQ', maps: 'Open in Google Maps',
    ogLocale: 'en_US', ogAlt: 'id_ID',
  },
  id: {
    lang: 'id', path: '/id/f1-2027', other: '/f1-2027', home: '/id',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    wd: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    rp: (jt) => 'Rp ' + Math.round(jt * 1e6).toLocaleString('de-DE'),
    rpShort: (jt) => 'Rp ' + String(jt).replace('.', ',') + ' jt',
    title: 'Trip F1 2027 dari Indonesia: 11 Grand Prix | Kemal Sports',
    desc: 'Paket nonton F1 2027 dari Jakarta: Jeddah, Melbourne, Suzuka, Portimão, Silverstone, Spielberg, Spa, Budapest, Monza, Baku dan Singapura. All-in mulai Rp 27 jt.',
    eyebrow: 'Kemal Sports Travel · Formula 1 2027',
    h1: 'F1 2027: pilih race-mu.',
    dek: '11 trip Grand Prix dari Jakarta, Maret sampai Oktober 2027. Pesawat, penginapan, tiket F1 dan tour leader dalam satu paket. Tap race untuk lihat pilihan tribun, harga dan itinerary.',
    stats: [['11', 'Grand Prix'], ['Mar – Okt', 'musim 2027'], ['Rp 27 jt', 'paket termurah']],
    calendar: 'Kalender', round: 'Round', race: 'Race', from: 'Mulai',
    before: 'Before summer break', after: 'After summer break',
    sprint: 'Sprint', raceWk: 'Race weekend', trip: 'Trip',
    seats: 'Pilihan tiket · per orang, all-in', plan: 'Itinerary', incl: 'Termasuk', excl: 'Belum termasuk',
    labels: { dep: 'Keberangkatan', ret: 'Kepulangan', addon: 'Add-on', sunday: 'Sunday only' },
    day: 'Day', open: 'Lihat tribun & itinerary', book: 'Booking race ini',
    bookText: (r) => `Halo Avi, saya mau booking trip F1 2027 ${r.gp} (${r.city}).`,
    note: 'Itinerary dapat berubah mengikuti jadwal resmi F1. Harga per orang, kuota terbatas tiap race.',
    ctaH: 'Bingung pilih race?', ctaP: 'Kasih tahu Avi budget dan tanggalmu. Semua paket bisa dicicil: DP 80%, 50% atau 30%, atau skema custom.',
    ctaBtn: 'Tanya Avi via WhatsApp', ctaText: 'Halo Avi, saya mau tanya soal trip F1 2027.',
    payLink: 'Lihat skema pembayaran', back: 'Semua trip Kemal Sports',
    nav: [['/id#podcasts', 'Podcast'], ['/id#trips', 'Trip'], ['/id#media', 'Kerja sama'], ['/id#contact', 'Kontak'], ['/id/jurnal', 'Jurnal']],
    navLabel: 'Utama', skip: 'Langsung ke konten', brand: 'Kemal Sports, beranda', langLabel: 'Bahasa',
    bookNav: 'Booking trip', bookNavText: 'Halo Avi, saya mau booking trip Kemal Sports.',
    crumbs: ['Beranda', 'Trip', 'F1 2027'],
    footBig: 'Sampai ketemu di stadion.', hq: 'Kantor Kemal Sports', maps: 'Buka di Google Maps',
    ogLocale: 'id_ID', ogAlt: 'en_US',
  },
}

const d = (iso) => new Date(iso + 'T12:00:00Z')
const day = (t, iso) => `${d(iso).getUTCDate()} ${t.months[d(iso).getUTCMonth()]}`
const range = (t, a, b) => {
  const A = d(a), B = d(b)
  return A.getUTCMonth() === B.getUTCMonth()
    ? `${A.getUTCDate()}–${B.getUTCDate()} ${t.months[A.getUTCMonth()]}`
    : `${day(t, a)} – ${day(t, b)}`
}
const wday = (t, a, b) => {
  const s = `${t.wd[d(a).getUTCDay()]}, ${day(t, a)}`
  return b ? `${t.wd[d(a).getUTCDay()]}–${t.wd[d(b).getUTCDay()]}, ${range(t, a, b)}` : s
}
const minPrice = (r) => Math.min(...r.tiers.map((x) => Math.min(x[3], x[4] ?? Infinity)))
const nDays = (r) => Math.round((d(r.trip[1]) - d(r.trip[0])) / 864e5) + 1

function dayRows(t, r, k) {
  let n = 0
  return r.days.map(([type, a, b, tEN, tID, xEN, xID]) => {
    const isDay = ['day', 'f1', 'race'].includes(type)
    let label
    if (isDay) {
      n += 1
      const span = b ? Math.round((d(b) - d(a)) / 864e5) : 0
      label = span ? `${t.day} ${n}–${n + span}` : `${t.day} ${n}`
      n += span
    } else label = t.labels[type]
    const title = k === 'en' ? tEN : tID
    const text = k === 'en' ? xEN : xID
    return `<li class="d-${type}"><div class="d-when"><span class="d-tag">${esc(label)}</span><span>${esc(wday(t, a, b))}</span></div><div><b>${esc(title)}</b><p>${esc(text)}</p></div></li>`
  }).join('')
}

function tierTable(t, r) {
  if (r.dual) {
    return `<table class="tiers dual"><thead><tr><th scope="col"><span class="sr-only">Seat</span></th><th scope="col">${esc(r.dual[0])}</th><th scope="col">${esc(r.dual[1])}</th></tr></thead><tbody>${r.tiers.map(([n, , , p1, p2], i) => `<tr><th scope="row">${esc(n)}</th><td${i === 0 ? ' class="lo"' : ''}>${t.rp(p1)}</td><td${i === 0 ? ' class="lo"' : ''}>${t.rp(p2)}</td></tr>`).join('')}</tbody></table>`
  }
  return `<table class="tiers"><tbody>${r.tiers.map(([n, nEN, nID, p], i) => `<tr><th scope="row">${esc(n)}<span>${esc(t.lang === 'en' ? nEN : nID)}</span></th><td${i === 0 ? ' class="lo"' : ''}>${t.rp(p)}</td></tr>`).join('')}</tbody></table>`
}

function raceCard(t, r) {
  const k = t.lang
  const tag = k === 'en' ? r.tagEN : r.tagID
  const facts = k === 'en' ? r.factsEN : r.factsID
  const incl = k === 'en' ? r.inclEN : r.inclID
  const excl = k === 'en' ? r.exclEN : r.exclID
  return `<details class="race" id="${r.slug}">
  <summary>
    <span class="r-no">R${String(r.round).padStart(2, '0')}</span>
    <span class="r-main"><span class="r-gp">${esc(r.gp)}${r.sprint ? ` <em>${t.sprint}</em>` : ''}</span><span class="r-city">${esc(r.city)}</span><span class="r-tag">${esc(tag)}</span></span>
    <span class="r-date"><small>${t.raceWk}</small><time datetime="${r.race[0]}">${esc(range(t, r.race[0], r.race[1]))}</time></span>
    <span class="r-price"><small>${t.from}</small><b>${esc(t.rpShort(minPrice(r)))}</b></span>
    <span class="r-toggle" aria-hidden="true"></span>
  </summary>
  <div class="r-body">
    <figure class="r-img"><img src="${r.img}" alt="" width="1200" height="800" loading="lazy" decoding="async"></figure>
    <div class="r-info">
      <ul class="r-facts"><li>${t.trip}: ${esc(range(t, r.trip[0], r.trip[1]))} · ${nDays(r)} ${k === 'en' ? 'days' : 'hari'}</li>${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h3 class="r-h">${t.seats}</h3>
      ${tierTable(t, r)}
      <a class="btn btn-pink" href="${WA}${encodeURIComponent(t.bookText(r))}">${t.book}</a>
    </div>
    <div class="r-plan">
      <h3 class="r-h">${t.plan}</h3>
      <ol class="r-days">${dayRows(t, r, k)}</ol>
      <div class="r-incl"><div><h4>${t.incl}</h4><ul>${incl.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>${t.excl}</h4><ul class="x">${excl.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
    </div>
  </div>
</details>`
}

function calendarRows(t) {
  return races.map((r) => `<li><a href="#${r.slug}"><span class="c-no">R${String(r.round).padStart(2, '0')}</span><span class="c-date">${esc(range(t, r.race[0], r.race[1]))}</span><span class="c-city">${esc(r.city)}</span><span class="c-price">${esc(t.rpShort(minPrice(r)))}</span></a></li>`).join('')
}

function jsonLd(t) {
  const url = SITE + t.path
  const items = races.map((r, i) => ({
    '@type': 'ListItem', position: i + 1,
    item: {
      '@type': 'Product', name: `F1 ${r.gp} 2027 trip: ${r.city}`, url: `${url}#${r.slug}`, image: SITE + r.img,
      brand: { '@type': 'Brand', name: 'Kemal Sports' },
      offers: { '@type': 'AggregateOffer', priceCurrency: 'IDR', lowPrice: Math.round(minPrice(r) * 1e6), highPrice: Math.round(Math.max(...r.tiers.map((x) => Math.max(x[3], x[4] ?? 0))) * 1e6), offerCount: r.tiers.length * (r.dual ? 2 : 1), availability: 'https://schema.org/LimitedAvailability', url: `${url}#${r.slug}` },
    },
  }))
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: t.title, description: t.desc, inLanguage: t.lang, isPartOf: { '@id': SITE + '/#website' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.crumbs[0], item: SITE + (t.home === '/' ? '/' : t.home) },
        { '@type': 'ListItem', position: 2, name: t.crumbs[1], item: SITE + (t.home === '/' ? '' : t.home) + '/#trips' },
        { '@type': 'ListItem', position: 3, name: t.crumbs[2], item: url },
      ] },
      { '@type': 'ItemList', name: t.title, itemListElement: items },
    ],
  }, null, 2)
}

function page(k) {
  const t = L[k]
  const url = SITE + t.path
  const before = races.filter((r) => r.phase === 'before')
  const after = races.filter((r) => r.phase === 'after')
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/f1-2027">
<link rel="alternate" hreflang="id" href="${SITE}/id/f1-2027">
<link rel="alternate" hreflang="x-default" href="${SITE}/f1-2027">
<meta name="theme-color" content="#EE7DAC">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kemal Sports">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:locale:alternate" content="${t.ogAlt}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/f1.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${SITE}/img/f1.jpg">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" href="/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,700;1,800;1,900&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css">
<link rel="stylesheet" href="/css/f1.css">
<script type="application/ld+json">
${jsonLd(t)}
</script>
</head>
<body>
<nav class="nav" aria-label="${t.navLabel}">
  <div class="wrap">
    <a class="skip" href="#main">${t.skip}</a>
    <a class="brand" href="${t.home}" aria-label="${t.brand}"><img src="/img/logo.png" alt="Kemal Sports" width="70" height="48"></a>
    <ul>
${t.nav.map(([h, n]) => `      <li><a href="${h}"${n === 'Trips' || n === 'Trip' ? ' aria-current="page"' : ''}>${n}</a></li>`).join('\n')}
    </ul>
    <div class="lang" aria-label="${t.langLabel}">${k === 'en' ? `<a href="/f1-2027" aria-current="true" hreflang="en">EN</a><a href="/id/f1-2027" hreflang="id" lang="id">ID</a>` : `<a href="/f1-2027" hreflang="en" lang="en">EN</a><a href="/id/f1-2027" aria-current="true" hreflang="id">ID</a>`}</div>
    <a class="btn btn-pink" href="${WA}${encodeURIComponent(t.bookNavText)}">${t.bookNav}</a>
  </div>
</nav>
<main id="main">
<header class="f1-hero dark">
  <img class="f1-hero-bg" src="/img/trip-grandstand.jpg" alt="" width="1600" height="900" fetchpriority="high" decoding="async">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${t.home}">${t.crumbs[0]}</a></li><li><a href="${t.home === '/' ? '' : t.home}/#trips">${t.crumbs[1]}</a></li><li aria-current="page">${t.crumbs[2]}</li></ol></nav>
    <p class="eyebrow">${t.eyebrow}</p>
    <h1>${esc(t.h1)}</h1>
    <p class="lede">${esc(t.dek)}</p>
    <dl class="f1-stats">${t.stats.map(([a, b]) => `<div><dt>${esc(b)}</dt><dd>${esc(a)}</dd></div>`).join('')}</dl>
  </div>
</header>

<section class="f1-cal" aria-labelledby="h-cal">
  <div class="wrap">
    <h2 id="h-cal" class="f1-h2">${t.calendar}</h2>
    <ol class="cal">${calendarRows(t)}</ol>
  </div>
</section>

<section class="f1-races" aria-labelledby="h-before">
  <div class="wrap">
    <h2 id="h-before" class="f1-h2">${t.before}</h2>
    <div class="race-list">
${before.map((r) => raceCard(t, r)).join('\n')}
    </div>
    <h2 id="h-after" class="f1-h2">${t.after}</h2>
    <div class="race-list">
${after.map((r) => raceCard(t, r)).join('\n')}
    </div>
    <p class="fixture-note">${esc(t.note)}</p>
    <div class="combo">
      <h3>${t.ctaH}</h3>
      <p>${esc(t.ctaP)} <a href="${t.home === '/' ? '' : t.home}/#payment">${t.payLink}</a></p>
      <a class="btn btn-ink" href="${WA}${encodeURIComponent(t.ctaText)}">${t.ctaBtn}</a>
    </div>
    <p class="f1-back"><a href="${t.home === '/' ? '' : t.home}/#trips">${t.back}</a></p>
  </div>
</section>
</main>
<footer>
  <div class="wrap">
    <div class="foot-left">
      <p class="big">${t.footBig}</p>
      <address class="office">
        <span class="office-label">${t.hq}</span>
        Jl. Kemang Timur VII No. 6, Bangka, Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Jl.+Kemang+Timur+VII+No.+6+Bangka+Mampang+Prapatan+Jakarta+Selatan+12730">${t.maps}</a>
      </address>
    </div>
    <div class="foot-right"><span class="foot-logo"><img src="/img/logo.png" alt="Kemal Sports" width="105" height="72" loading="lazy" decoding="async"></span><small>© 2026 Kemal Sports · Kemal Palevi</small></div>
  </div>
</footer>
<script>
if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el && el.tagName === 'DETAILS') el.open = true }
document.querySelectorAll('.cal a').forEach((a) => a.addEventListener('click', () => { const el = document.getElementById(a.hash.slice(1)); if (el) el.open = true }))
</script>
</body>
</html>
`
}

for (const k of ['en', 'id']) {
  const out = join(root, L[k].path.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, page(k))
  console.log('wrote', out)
}

// Compact rows for the homepage F1 card.
export function homeRows(k) {
  const t = L[k]
  return races.map((r) => `<li><a href="${t.path}#${r.slug}"><b>${esc(range(t, r.race[0], r.race[1]))}</b><span>${esc(r.city)} · ${esc(r.gp)}</span><em>${esc(t.rpShort(minPrice(r)))}</em></a></li>`).join('')
}
