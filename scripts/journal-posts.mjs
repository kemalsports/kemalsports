// Trip Journal content. Each post has an English and an Indonesian version.
// Add a new post here, then run `pnpm journal` to rebuild the pages, homepage strip and sitemap.
// Posts are listed newest first by `published`.

const WA = 'https://wa.me/6281918181840?text='

export const posts = [
  {
    key: 'scam-warning',
    published: '2026-11-29',
    updated: '2026-11-29',
    image: { src: '/img/journal-scam-hero.jpg', width: 1200, height: 800 },
    en: {
      slug: 'fake-kemal-sports-accounts-scam-warning',
      category: 'Official announcement · Scam alert',
      short: 'Fake Kemal Sports accounts',
      title: 'Someone is pretending to be us: how to spot a fake Kemal Sports account',
      seoTitle: 'Scam Alert: Fake Kemal Sports Accounts and How to Check | Kemal Sports',
      description:
        'Fake accounts such as @kemalsporttravel are copying Kemal Sports’ name, logo and trip posters to take transfers. Here are our only official accounts, the one booking number, four checks before you pay and what to do if you already transferred.',
      dek: 'Fake accounts are using our name, logo and posters to take people’s money. Read this before you transfer anything.',
      imageAlt: 'Illustration: hands holding a phone at night, showing a chat message demanding an urgent bank transfer with a red warning sign over it',
      caption: 'Official announcement from Kemal Sports, November 2026. Illustration.',
      answer:
        'The Instagram account <strong>@kemalsporttravel</strong> and its WhatsApp number are <strong>not Kemal Sports</strong>. Our only official accounts are <strong>@kemalsports</strong> and <strong>@kemalpalevi</strong>, our only website is <strong>www.kemalsports.com</strong>, and trips are booked only through WhatsApp <strong>+62 819-1818-1840 (Avi)</strong>. If anyone else asks you to transfer money, do not pay.',
      body: `
<p>Over the last few weeks a number of you have messaged us about trips you saw advertised on Instagram. Some of those ads were not ours. Someone has set up fake accounts using the Kemal Sports name, logo and trip posters, and they are asking people to transfer deposits to their own bank accounts. Please read this to the end before you pay anyone.</p>

<h2>This is not our account</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-fake-account.webp" alt="Screenshot of the Instagram profile kemalsporttravel with a blue tick, about 24.7 thousand followers, a blue circle logo and a WhatsApp link, stamped FAKE" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>The fake profile @kemalsporttravel.</figcaption>
</figure>
<p><strong>@kemalsporttravel</strong> has nothing to do with Kemal Sports. The blue tick, the sponsored ads and the 24 thousand followers <strong>do not prove it is real</strong>. The WhatsApp number in its bio, starting +62 823, is <strong>not our number</strong>.</p>

<h2>How the scam works</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-scam-method.webp" alt="A sponsored Instagram ad from the fake account, copying our AFC Asian Cup 2027 umroh trip poster with a Chat on WhatsApp button" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>A sponsored ad from the fake account, using a copy of our poster.</figcaption>
</figure>
<ol>
  <li><strong>They copy our poster.</strong> The trip name, the price and the design are copied exactly.</li>
  <li><strong>They pay for a sponsored ad</strong> so it shows up in your feed and looks official.</li>
  <li><strong>They move you to a private WhatsApp</strong> with a “promo” or “last slot” so you rush.</li>
  <li><strong>They ask for a deposit or full payment.</strong> The money goes to their account, <strong>not to us</strong>.</li>
</ol>

<h2>Our only logo</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-official-logo.webp" alt="The official pink Kemal Sports wordmark next to the fake blue circle KEMALSPORT TRAVEL logo, crossed out" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Ours is the pink wordmark. The blue circle logo is not ours.</figcaption>
</figure>
<p>The blue circle “KEMALSPORT TRAVEL” logo belongs to the fake account. We have <strong>never</strong> used it. Be careful though: a fake account can also paste our real logo onto its posters, so always check <strong>which account posted it</strong>.</p>

<h2>Our only official accounts</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-official-accounts.webp" alt="List of official Kemal Sports accounts on Instagram, YouTube, TikTok, Threads, the website and the WhatsApp booking number" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Anything not on this list is not us.</figcaption>
</figure>
<ul>
  <li><strong>Instagram:</strong> @kemalsports and @kemalpalevi</li>
  <li><strong>YouTube:</strong> Kemal Palevi, @KemalPaleviTV</li>
  <li><strong>TikTok:</strong> @kemalpalevi</li>
  <li><strong>Threads:</strong> @kemalsports and @kemalpalevi</li>
  <li><strong>Website:</strong> www.kemalsports.com</li>
  <li><strong>WhatsApp booking:</strong> +62 819-1818-1840 (Avi)</li>
</ul>
<p>Check the spelling letter by letter: <strong>kemalsports</strong>, not kemalsporttravel, kemalsport_travel or anything similar.</p>

<h2>Before you transfer, check these four things</h2>
<ul>
  <li><strong>The account.</strong> The username must be exactly @kemalsports or @kemalpalevi.</li>
  <li><strong>The blue tick.</strong> It can be bought now. It does not prove an account is real.</li>
  <li><strong>The number.</strong> Trips are booked only through WhatsApp +62 819-1818-1840 (Avi).</li>
  <li><strong>The bank account.</strong> Check it at cekrekening.id first. Unsure? Confirm with our official WhatsApp before you pay anything.</li>
</ul>

<h2>Already transferred? Don’t stay quiet. Report it.</h2>
<ol>
  <li><strong>Screenshot</strong> every chat and the transfer receipt.</li>
  <li><strong>Report the fake account</strong> on Instagram: Report → Pretending to be someone else.</li>
  <li><strong>Call your bank</strong> as soon as you can, then report it at patrolisiber.id or iasc.ojk.go.id.</li>
  <li><strong>Tell us</strong> on our official WhatsApp +62 819-1818-1840 or through www.kemalsports.com.</li>
</ol>
<p>Please share this with your friends and family so nobody else gets caught.</p>
`,
      trip: {
        comp: 'Official announcement',
        date: 'November 2026',
        name: 'Not sure an offer is really from us?',
        venue: 'Official WhatsApp: +62 819-1818-1840 (Avi)',
        note: 'Check with us before you pay anything',
        wa: 'Hi Avi, I want to check whether this account or trip offer is really from Kemal Sports.',
      },
      faq: [
        { q: 'Is @kemalsporttravel the official Kemal Sports account?', a: 'No. @kemalsporttravel is a fake account with no connection to Kemal Sports. Our official Instagram accounts are @kemalsports and @kemalpalevi.' },
        { q: 'What is the official Kemal Sports booking number?', a: 'Trips are booked only through WhatsApp +62 819-1818-1840 (Avi). Any other number is not ours.' },
        { q: 'Does a blue tick mean the account is real?', a: 'No. Blue ticks can be bought now, and the fake account has one. Always check the exact username instead.' },
        { q: 'How can I check a bank account before transferring?', a: 'Search the account number at cekrekening.id, and confirm with our official WhatsApp before you pay anything.' },
        { q: 'What should I do if I already transferred money to a fake account?', a: 'Screenshot the chats and receipt, report the account on Instagram, call your bank straight away, report it at patrolisiber.id or iasc.ojk.go.id, and let us know on our official WhatsApp.' },
      ],
      signoff: 'Stay safe, and see you at the next match. Kemal',
    },
    id: {
      slug: 'waspada-penipuan-akun-palsu-kemal-sports',
      category: 'Pengumuman resmi · Waspada penipuan',
      short: 'Akun palsu Kemal Sports',
      title: 'Ada yang ngaku-ngaku jadi kami: cara mengenali akun palsu Kemal Sports',
      seoTitle: 'Waspada Penipuan: Akun Palsu Kemal Sports dan Cara Ceknya | Kemal Sports',
      description:
        'Akun palsu seperti @kemalsporttravel memakai nama, logo dan poster trip Kemal Sports untuk minta transfer. Ini daftar akun resmi kami, satu-satunya nomor booking, 4 hal yang wajib dicek sebelum bayar, dan yang harus dilakukan kalau sudah terlanjur transfer.',
      dek: 'Akun palsu pakai nama, logo dan poster kami buat nipu. Baca sampai habis sebelum transfer apa pun.',
      imageAlt: 'Ilustrasi: tangan memegang HP di malam hari, menampilkan chat yang minta transfer bank segera dengan tanda peringatan merah',
      caption: 'Pengumuman resmi Kemal Sports, November 2026. Ilustrasi.',
      answer:
        'Akun Instagram <strong>@kemalsporttravel</strong> dan nomor WhatsApp-nya <strong>bukan Kemal Sports</strong>. Akun resmi kami cuma <strong>@kemalsports</strong> dan <strong>@kemalpalevi</strong>, website resmi cuma <strong>www.kemalsports.com</strong>, dan booking trip cuma lewat WhatsApp <strong>+62 819-1818-1840 (Avi)</strong>. Kalau ada pihak lain yang minta transfer, jangan bayar.',
      body: `
<p>Beberapa minggu terakhir banyak dari kalian yang chat kami soal trip yang kalian lihat di iklan Instagram. Sebagian iklan itu bukan punya kami. Ada yang bikin akun palsu pakai nama, logo dan poster trip Kemal Sports, lalu minta orang transfer DP ke rekening mereka sendiri. Tolong baca sampai habis sebelum kamu bayar ke siapa pun.</p>

<h2>Ini bukan akun kami</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-fake-account.webp" alt="Tangkapan layar profil Instagram kemalsporttravel dengan centang biru, sekitar 24,7 ribu followers, logo lingkaran biru dan link WhatsApp, dicap PALSU" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Profil palsu @kemalsporttravel.</figcaption>
</figure>
<p>Akun <strong>@kemalsporttravel</strong> tidak ada hubungannya dengan Kemal Sports. Centang biru, iklan bersponsor dan 24 ribu followers <strong>bukan jaminan asli</strong>. Nomor WhatsApp di bio-nya, yang berawalan +62 823, <strong>bukan nomor kami</strong>.</p>

<h2>Modus penipuannya</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-scam-method.webp" alt="Iklan bersponsor Instagram dari akun palsu yang menyalin poster trip umroh dan AFC Asian Cup 2027 kami, dengan tombol Ngobrol di WhatsApp" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Contoh iklan bersponsor dari akun palsu, pakai salinan poster kami.</figcaption>
</figure>
<ol>
  <li><strong>Copas poster kami.</strong> Nama trip, harga, sampai desain poster disalin persis.</li>
  <li><strong>Pasang iklan bersponsor</strong> biar muncul di feed kamu dan kelihatan resmi.</li>
  <li><strong>Arahkan ke WA pribadi.</strong> Dikasih “promo” atau “slot terakhir” biar kamu buru-buru.</li>
  <li><strong>Minta DP atau transfer.</strong> Uangnya masuk ke rekening mereka, <strong>bukan ke kami</strong>.</li>
</ol>

<h2>Logo kami cuma ini</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-official-logo.webp" alt="Logo resmi Kemal Sports berwarna pink di samping logo palsu lingkaran biru KEMALSPORT TRAVEL yang dicoret" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Logo kami yang pink. Logo lingkaran biru bukan punya kami.</figcaption>
</figure>
<p>Logo lingkaran biru “KEMALSPORT TRAVEL” dipakai akun palsu. Kami <strong>tidak pernah</strong> pakai logo itu. Tapi hati-hati: akun palsu juga bisa nempelin logo asli kami di posternya, jadi selalu cek juga <strong>akun yang posting</strong>.</p>

<h2>Cuma ini akun resmi kami</h2>
<figure class="post-fig">
  <img src="/img/journal-scam-official-accounts.webp" alt="Daftar akun resmi Kemal Sports di Instagram, YouTube, TikTok, Threads, website dan nomor WhatsApp booking" width="1080" height="1350" loading="lazy" decoding="async">
  <figcaption>Selain akun di daftar ini, itu bukan kami.</figcaption>
</figure>
<ul>
  <li><strong>Instagram:</strong> @kemalsports dan @kemalpalevi</li>
  <li><strong>YouTube:</strong> Kemal Palevi, @KemalPaleviTV</li>
  <li><strong>TikTok:</strong> @kemalpalevi</li>
  <li><strong>Threads:</strong> @kemalsports dan @kemalpalevi</li>
  <li><strong>Website:</strong> www.kemalsports.com</li>
  <li><strong>WA booking:</strong> +62 819-1818-1840 (Avi)</li>
</ul>
<p>Cek ejaannya huruf per huruf: <strong>kemalsports</strong>, bukan kemalsporttravel, kemalsport_travel atau sejenisnya.</p>

<h2>Sebelum transfer, cek 4 hal ini</h2>
<ul>
  <li><strong>Cek akun.</strong> Username harus persis @kemalsports atau @kemalpalevi.</li>
  <li><strong>Centang biru.</strong> Sekarang bisa dibeli. Bukan bukti akun itu asli.</li>
  <li><strong>Cek nomor.</strong> Booking trip resmi cuma lewat WA +62 819-1818-1840 (Avi).</li>
  <li><strong>Cek rekening.</strong> Cek dulu di cekrekening.id. Ragu? Konfirmasi ke WA resmi kami sebelum bayar apa pun.</li>
</ul>

<h2>Udah terlanjur transfer? Jangan diam. Laporkan.</h2>
<ol>
  <li><strong>Screenshot</strong> semua chat dan bukti transfer.</li>
  <li><strong>Report akun palsunya</strong> di Instagram: Laporkan → Berpura-pura jadi orang lain.</li>
  <li><strong>Hubungi bank kamu</strong> secepatnya, lalu lapor ke patrolisiber.id atau iasc.ojk.go.id.</li>
  <li><strong>Kabari kami</strong> di WA resmi +62 819-1818-1840 atau lewat www.kemalsports.com.</li>
</ol>
<p>Share ke teman dan keluarga, biar gak ada korban lagi.</p>
`,
      trip: {
        comp: 'Pengumuman resmi',
        date: 'November 2026',
        name: 'Ragu tawaran itu dari kami?',
        venue: 'WA resmi: +62 819-1818-1840 (Avi)',
        note: 'Konfirmasi dulu sebelum bayar apa pun',
        wa: 'Halo Avi, saya mau cek apakah akun atau tawaran trip ini benar dari Kemal Sports.',
      },
      faq: [
        { q: 'Apakah @kemalsporttravel akun resmi Kemal Sports?', a: 'Bukan. @kemalsporttravel adalah akun palsu yang tidak ada hubungannya dengan Kemal Sports. Akun Instagram resmi kami @kemalsports dan @kemalpalevi.' },
        { q: 'Berapa nomor booking resmi Kemal Sports?', a: 'Booking trip cuma lewat WhatsApp +62 819-1818-1840 (Avi). Selain nomor itu, bukan nomor kami.' },
        { q: 'Apakah centang biru berarti akunnya asli?', a: 'Tidak. Centang biru sekarang bisa dibeli, dan akun palsu itu juga punya. Selalu cek username-nya persis.' },
        { q: 'Bagaimana cara cek rekening sebelum transfer?', a: 'Cek nomor rekeningnya di cekrekening.id, lalu konfirmasi ke WhatsApp resmi kami sebelum bayar apa pun.' },
        { q: 'Apa yang harus dilakukan kalau sudah terlanjur transfer ke akun palsu?', a: 'Screenshot semua chat dan bukti transfer, report akunnya di Instagram, hubungi bank kamu secepatnya, lapor ke patrolisiber.id atau iasc.ojk.go.id, dan kabari kami di WhatsApp resmi.' },
      ],
      signoff: 'Tetap waspada, sampai ketemu di pertandingan berikutnya. Kemal',
    },
  },

  {
    key: 'ao-2027-cost',
    published: '2026-11-29',
    updated: '2026-11-29',
    image: { src: '/img/journal-ao-rod-laver.jpg', width: 1200, height: 510 },
    en: {
      slug: 'australian-open-2027-trip-cost-diy-vs-package',
      category: 'Price guide · Tennis',
      short: 'Australian Open 2027 cost',
      title: 'Australian Open 2027 from Indonesia: going on your own vs joining our trip',
      seoTitle: 'Australian Open 2027 Trip Cost from Indonesia: DIY vs Package | Kemal Sports',
      description:
        'What it really costs to watch the Australian Open 2027 semifinals at Rod Laver Arena from Jakarta. Flights, tickets, hotel and transfers priced one by one: about Rp 42.3 million on your own vs Rp 36.9 million with Kemal Sports × TLN.',
      dek: 'Women’s semifinal on 28 January, men’s on 29 January, Rod Laver Arena. We priced every piece of the trip so you can judge for yourself.',
      imageAlt: 'Illustration: a packed tennis arena at night with a floodlit blue court and the Melbourne skyline beyond',
      caption: 'Semifinal night at Rod Laver Arena. Illustration.',
      answer:
        'Watching both Australian Open 2027 singles semifinals from Jakarta costs about <strong>Rp 42,300,000 per person</strong> if you book flights, tickets, hotel and transfers yourself. Our Kemal Sports × Traveling Luar Negeri trip is <strong>Rp 36,900,000 per person</strong> for the same things plus a tour leader, so you save about <strong>Rp 5,400,000</strong>. The Australian visa is not included in either option.',
      body: `
<p>Every January someone asks me the same question: is it cheaper to just go to the Australian Open on your own? Fair question. So we did the maths properly, item by item, using real 2026 prices.</p>

<h2>Option 1: going on your own</h2>
<p>Here is what the same trip costs if you book every piece yourself: Garuda both ways, both semifinal tickets and five nights in Melbourne.</p>
<div class="cost-table" role="region" aria-label="Cost of going on your own" tabindex="0">
<table>
  <thead><tr><th scope="col">Item</th><th scope="col">Estimate per person</th></tr></thead>
  <tbody>
    <tr><th scope="row">Garuda return flights<small>Jakarta – Melbourne, AO season</small></th><td>± Rp 14,000,000</td></tr>
    <tr><th scope="row">Women’s + men’s semifinal tickets<small>2026 official prices: A$339 + A$569, if you can get them</small></th><td>± Rp 10,900,000</td></tr>
    <tr><th scope="row">Hotel, 5 nights<small>Own room, average A$262 a night</small></th><td>± Rp 15,700,000</td></tr>
    <tr><th scope="row">Airport transfers, both ways<small>Taxi or ride-hailing, about A$140</small></th><td>± Rp 1,700,000</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Total</th><td>± Rp 42,300,000</td></tr></tfoot>
</table>
</div>
<p class="cost-note">Estimates per person at about Rp 12,000 per Australian dollar. Tickets use the cheapest 2026 official seats. Hotel uses the average Melbourne hotel rate in January 2026. The Australian visa is not included in either option.</p>

<h2>Option 2: joining the Kemal Sports × TLN trip</h2>
<p>One price, everything sorted: <strong>Rp 36,900,000 per person</strong>. That covers:</p>
<ul>
  <li>Garuda Indonesia return flights (full-service)</li>
  <li>Accommodation in Melbourne</li>
  <li>Airport transfers by car</li>
  <li>Tickets to the women’s <strong>and</strong> men’s semifinals at Rod Laver Arena</li>
  <li>A tour leader from departure to coming home</li>
</ul>

<h2>Head to head</h2>
<div class="cost-table" role="region" aria-label="Going on your own vs joining the trip" tabindex="0">
<table>
  <thead><tr><th scope="col">Option</th><th scope="col">Per person</th></tr></thead>
  <tbody>
    <tr><th scope="row">Going on your own</th><td>± Rp 42,300,000</td></tr>
    <tr><th scope="row">Joining our trip</th><td>Rp 36,900,000</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">You save about</th><td>Rp 5,400,000</td></tr></tfoot>
</table>
</div>
<p>And that is before you count the hours of sorting it all out yourself.</p>

<h2>What the calculator leaves out</h2>
<ul>
  <li><strong>Semifinal tickets go fast.</strong> Rod Laver seats for the late rounds sell out quickly. Leave it late and what is left is on resale, far above the official price.</li>
  <li><strong>Four bookings become one chat.</strong> Flights, hotel, tickets and transfers: no ticket wars, no juggling four websites.</li>
  <li><strong>A tour leader with you.</strong> From Jakarta and back. Lost in Melbourne? Someone has it handled.</li>
  <li><strong>Watching with Adryan &amp; Nessa.</strong> It is not just tennis, it is the whole trip with a group.</li>
</ul>

<h2>The itinerary, 26 January – 1 February 2027</h2>
<ul>
  <li><strong>Tue 26 Jan:</strong> Jakarta → Melbourne on Garuda via Denpasar, arriving the next morning.</li>
  <li><strong>Wed 27 Jan:</strong> Free time to explore Melbourne.</li>
  <li><strong>Thu 28 Jan:</strong> Women’s semifinal at Rod Laver Arena (ticket included).</li>
  <li><strong>Fri 29 Jan:</strong> Men’s semifinal at Rod Laver Arena (ticket included).</li>
  <li><strong>Sat–Sun 30–31 Jan:</strong> Women’s and men’s finals, optional with an add-on ticket.</li>
  <li><strong>Mon 1 Feb:</strong> Melbourne → Jakarta, Garuda direct, arriving in the afternoon.</li>
</ul>
<p>Places are limited. If you want in, message Avi on WhatsApp and we will hold your seat.</p>
`,
      trip: {
        comp: 'Australian Open · Grand Slam tennis',
        date: '26 Jan – 1 Feb 2027',
        name: 'Australian Open 2027: Semifinals',
        venue: 'Rod Laver Arena, Melbourne',
        price: 'Rp 36,900,000 per person',
        wa: 'Hi Avi, I want to book the Australian Open 2027 semifinal trip (26 Jan – 1 Feb 2027).',
      },
      faq: [
        { q: 'How much does it cost to watch the Australian Open 2027 from Indonesia?', a: 'Booking flights, both semifinal tickets, five hotel nights and airport transfers yourself comes to about Rp 42,300,000 per person. The Kemal Sports × TLN semifinal trip is Rp 36,900,000 per person.' },
        { q: 'When are the Australian Open 2027 semifinals?', a: 'The women’s singles semifinal is on Thursday 28 January 2027 and the men’s on Friday 29 January 2027, both at Rod Laver Arena in Melbourne.' },
        { q: 'What is included in the trip?', a: 'Garuda Indonesia return flights, accommodation, airport transfers by car, standard tickets to both semifinals and a tour leader. Final tickets are available as an add-on.' },
        { q: 'Is the Australian visa included?', a: 'No. Indonesian passport holders need an Australian visa, which is not included in either option. We help you with the application.' },
        { q: 'Can I add the finals?', a: 'Yes. Tickets to the women’s and men’s finals on 30 and 31 January are available as add-ons.' },
      ],
      signoff: 'See you at Rod Laver. Kemal',
    },
    id: {
      slug: 'biaya-nonton-australian-open-2027',
      category: 'Panduan harga · Tenis',
      short: 'Biaya Australian Open 2027',
      title: 'Nonton Australian Open 2027 dari Indonesia: berangkat sendiri atau ikut trip?',
      seoTitle: 'Biaya Nonton Australian Open 2027 dari Indonesia: Sendiri vs Ikut Trip | Kemal Sports',
      description:
        'Berapa biaya asli nonton semifinal Australian Open 2027 di Rod Laver Arena dari Jakarta? Pesawat, tiket, hotel dan transfer kami hitung satu per satu: sekitar Rp 42,3 juta kalau sendiri vs Rp 36,9 juta ikut trip Kemal Sports × TLN.',
      dek: 'Semifinal putri 28 Januari, semifinal putra 29 Januari, Rod Laver Arena. Kita hitung biayanya satu per satu, biar kamu yang nilai.',
      imageAlt: 'Ilustrasi: arena tenis penuh penonton di malam hari dengan lapangan biru yang terang dan pemandangan kota Melbourne di belakangnya',
      caption: 'Malam semifinal di Rod Laver Arena. Ilustrasi.',
      answer:
        'Nonton dua semifinal tunggal Australian Open 2027 dari Jakarta kira-kira <strong>Rp 42.300.000 per orang</strong> kalau pesawat, tiket, hotel dan transfer kamu pesan sendiri. Trip Kemal Sports × Traveling Luar Negeri <strong>Rp 36.900.000 per orang</strong> untuk hal yang sama plus tour leader, jadi kamu hemat sekitar <strong>Rp 5.400.000</strong>. Visa Australia tidak termasuk di kedua opsi.',
      body: `
<p>Setiap Januari pasti ada yang tanya hal yang sama: lebih murah nggak sih kalau berangkat sendiri ke Australian Open? Pertanyaan yang wajar. Jadi kami hitung beneran, item per item, pakai harga asli 2026.</p>

<h2>Opsi 1: berangkat sendiri</h2>
<p>Ini biaya trip yang sama kalau semuanya kamu pesan sendiri: Garuda PP, tiket dua semifinal dan lima malam di Melbourne.</p>
<div class="cost-table" role="region" aria-label="Biaya berangkat sendiri" tabindex="0">
<table>
  <thead><tr><th scope="col">Item</th><th scope="col">Estimasi per orang</th></tr></thead>
  <tbody>
    <tr><th scope="row">Pesawat Garuda PP<small>Jakarta – Melbourne, musim AO</small></th><td>± Rp 14.000.000</td></tr>
    <tr><th scope="row">Tiket semifinal putri + putra<small>Harga resmi 2026: A$339 + A$569, kalau kebagian</small></th><td>± Rp 10.900.000</td></tr>
    <tr><th scope="row">Hotel 5 malam<small>Kamar sendiri, rata-rata A$262/malam</small></th><td>± Rp 15.700.000</td></tr>
    <tr><th scope="row">Transfer bandara PP<small>Taksi / ride-hailing ±A$140</small></th><td>± Rp 1.700.000</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Total</th><td>± Rp 42.300.000</td></tr></tfoot>
</table>
</div>
<p class="cost-note">Estimasi per orang, kurs ±Rp 12.000/AUD. Tiket AO: harga resmi 2026, kursi termurah. Hotel: rata-rata tarif hotel Melbourne Januari 2026. Visa Australia tidak termasuk di kedua opsi.</p>

<h2>Opsi 2: ikut trip Kemal Sports × TLN</h2>
<p>Satu harga, semua beres: <strong>Rp 36.900.000 per orang</strong>. Sudah termasuk:</p>
<ul>
  <li>Pesawat Garuda Indonesia PP (full-service)</li>
  <li>Akomodasi selama di Melbourne</li>
  <li>Transfer bandara pakai mobil</li>
  <li>Tiket semifinal putri <strong>dan</strong> putra, Rod Laver Arena</li>
  <li>Tour leader dari berangkat sampai pulang</li>
</ul>

<h2>Head to head</h2>
<div class="cost-table" role="region" aria-label="Berangkat sendiri vs ikut trip" tabindex="0">
<table>
  <thead><tr><th scope="col">Opsi</th><th scope="col">Per orang</th></tr></thead>
  <tbody>
    <tr><th scope="row">Berangkat sendiri</th><td>± Rp 42.300.000</td></tr>
    <tr><th scope="row">Ikut trip</th><td>Rp 36.900.000</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Kamu hemat sekitar</th><td>Rp 5.400.000</td></tr></tfoot>
</table>
</div>
<p>Dan itu belum ngitung capeknya ngurus sendiri.</p>

<h2>Yang gak masuk kalkulator</h2>
<ul>
  <li><strong>Tiket semifinal itu rebutan.</strong> Kursi Rod Laver di babak akhir cepat habis. Telat sedikit, sisanya di resale dengan harga jauh di atas harga resmi.</li>
  <li><strong>4 booking jadi 1 chat.</strong> Pesawat, hotel, tiket, transfer: gak perlu war dan ngatur sendiri satu-satu.</li>
  <li><strong>Ada tour leader.</strong> Didampingi dari Jakarta sampai pulang. Bingung di Melbourne? Ada yang ngurus.</li>
  <li><strong>Nonton bareng Adryan &amp; Nessa.</strong> Bukan cuma nonton tenis, tapi pengalaman bareng satu rombongan.</li>
</ul>

<h2>Itinerary, 26 Januari – 1 Februari 2027</h2>
<ul>
  <li><strong>Selasa, 26 Jan:</strong> Jakarta → Melbourne, Garuda via Denpasar, tiba pagi berikutnya.</li>
  <li><strong>Rabu, 27 Jan:</strong> Free time, explore Melbourne sesukamu.</li>
  <li><strong>Kamis, 28 Jan:</strong> Semifinal putri di Rod Laver Arena (tiket termasuk).</li>
  <li><strong>Jumat, 29 Jan:</strong> Semifinal putra di Rod Laver Arena (tiket termasuk).</li>
  <li><strong>Sabtu–Minggu, 30–31 Jan:</strong> Final putri &amp; putra, opsional dengan tiket add-on.</li>
  <li><strong>Senin, 1 Feb:</strong> Melbourne → Jakarta, Garuda langsung, tiba sore.</li>
</ul>
<p>Kuota terbatas. Kalau mau ikut, langsung WhatsApp Avi dan kursimu kami amankan.</p>
`,
      trip: {
        comp: 'Australian Open · Tenis Grand Slam',
        date: '26 Jan – 1 Feb 2027',
        name: 'Australian Open 2027: Semifinal',
        venue: 'Rod Laver Arena, Melbourne',
        price: 'Rp 36.900.000 per orang',
        wa: 'Halo Avi, saya mau booking trip semifinal Australian Open 2027 (26 Jan – 1 Feb 2027).',
      },
      faq: [
        { q: 'Berapa biaya nonton Australian Open 2027 dari Indonesia?', a: 'Kalau pesawat, tiket dua semifinal, hotel lima malam dan transfer bandara dipesan sendiri, sekitar Rp 42.300.000 per orang. Trip semifinal Kemal Sports × TLN Rp 36.900.000 per orang.' },
        { q: 'Kapan semifinal Australian Open 2027?', a: 'Semifinal tunggal putri hari Kamis, 28 Januari 2027 dan semifinal putra hari Jumat, 29 Januari 2027, keduanya di Rod Laver Arena, Melbourne.' },
        { q: 'Apa saja yang termasuk di trip?', a: 'Pesawat Garuda Indonesia PP, akomodasi, transfer bandara pakai mobil, tiket standar dua semifinal dan tour leader. Tiket final tersedia sebagai add-on.' },
        { q: 'Apakah visa Australia sudah termasuk?', a: 'Belum. Pemegang paspor Indonesia butuh visa Australia, dan biayanya tidak termasuk di kedua opsi. Pengurusannya kami bantu.' },
        { q: 'Bisa tambah tiket final?', a: 'Bisa. Tiket final putri dan putra tanggal 30 dan 31 Januari tersedia sebagai add-on.' },
      ],
      signoff: 'Sampai ketemu di Rod Laver. Kemal',
    },
  },

  {
    key: 'como-psg',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/journal-como-lake.jpg', width: 1200, height: 806 },
    en: {
      slug: 'como-vs-psg-champions-league-trip',
      category: 'Match-day guide',
      short: 'Como vs PSG',
      title: 'Como vs PSG: the Champions League night I would fly halfway around the world for',
      seoTitle: 'Como vs PSG 2027: Champions League Trip from Indonesia | Kemal Sports',
      description:
        'Como host Paris Saint-Germain at Stadio Sinigaglia on 20 January 2027. Kemal on why it is the trip of the season, what match day by the lake looks like, and how to come with us from Indonesia.',
      dek: 'A lakeside ground, a club in its first-ever Champions League season, and PSG coming to town. Here is why I could not leave this one off the calendar.',
      imageAlt: 'Illustration: a small floodlit football stadium on the shore of a lake at dusk, with fans walking along the promenade',
      caption: 'Match night by the lake. Illustration.',
      answer:
        'Como vs Paris Saint-Germain is on <strong>Wednesday 20 January 2027</strong> at Stadio Giuseppe Sinigaglia, right on the shore of Lake Como, in Como’s first-ever Champions League season. Our hosted trip from Indonesia starts from <strong>Rp 44,000,000 per person</strong>, with your match ticket, flights, accommodation and a tour leader sorted.',
      body: `
<p>Every season there is one fixture I circle before anything else. For 2027 it is not a final and it is not a derby. It is Como at home to PSG.</p>
<p>If you only started watching Italian football recently, Como might look like a new club. They are not. They are an old club that spent years in the lower leagues, came back up to Serie A, and now, in their first-ever Champions League season, they get to host one of the richest teams in Europe in a stadium that sits basically on the water.</p>

<h2>A small ground for a very big night</h2>
<p>Stadio Giuseppe Sinigaglia is not San Siro. It is small, it is old, and the lake is right behind one of the stands. To meet UEFA standards for this season it was rebuilt in about 90 days. Think about that the next time someone in Jakarta says a renovation will take “two weeks, max”.</p>
<p>What I love about grounds like this is that you are close to everything. You hear the players talking. You feel the away end. You are not watching football on a giant screen inside a stadium, you are watching football.</p>

<h2>What match day looks like with us</h2>
<p>I do not like trips where you only see the hotel and the stadium. So match day on this one goes like this:</p>
<ul>
  <li><strong>Boat ride across the lake.</strong> We get on the water during the day, because you cannot come to Lake Como and not do that.</li>
  <li><strong>Walk to the stadium together.</strong> The whole group, scarves on, the town filling up with fans.</li>
  <li><strong>Post-match by the water.</strong> Win, lose or draw, we sit by the lake afterwards and argue about it. That is half the fun.</li>
</ul>

<h2>You do not need to be a Como fan</h2>
<p>Honestly, most people who ask me about this trip are not Como fans. They support Milan, Inter, Juve, Arsenal, United, whoever. They want it because it is a rare kind of football story: the small lakeside club against the superclub, in a competition Como have never played in before.</p>
<p>I am not going to promise you a lineup. PSG’s squad will be whatever it is in January. What I can promise is that the atmosphere for a club’s first Champions League nights is something special, and you only get to see it once.</p>

<h2>The practical bits</h2>
<p>Como is about an hour from Milan by train, so most trips fly in through Milan. January in northern Italy is cold, often close to zero at night, so bring real layers, not just the jacket you wear to the mall.</p>
<p>You will need a <strong>Schengen visa</strong> as an Indonesian passport holder. I wrote a separate guide on that: <a href="/journal/european-football-trip-from-indonesia-tickets-visa-cost">tickets, visa and what a football trip to Europe really costs</a>.</p>

<h2>Make it Como Week</h2>
<p>Seven days later, on <strong>27 January 2027</strong>, Como play <strong>FC Barcelona at the rebuilt Camp Nou</strong>. Two countries, two Champions League nights, one week. If you can get the time off work, that is the trip I would pick. Ask us about Como Week when you message.</p>
`,
      trip: {
        comp: 'UEFA Champions League',
        date: 'Wed 20 Jan 2027',
        name: 'Como vs Paris Saint-Germain',
        venue: 'Stadio Giuseppe Sinigaglia, Lake Como',
        price: 'From Rp 44,000,000 per person',
        wa: 'Hi Avi, I want to book the Como vs PSG trip (20 Jan 2027).',
      },
      faq: [
        { q: 'When is Como vs PSG?', a: 'Wednesday 20 January 2027, at Stadio Giuseppe Sinigaglia in Como, Italy. Kick-off time is confirmed by UEFA closer to the date.' },
        { q: 'How much is the Kemal Sports Como vs PSG trip?', a: 'It starts from Rp 44,000,000 per person and includes the match ticket, flights, accommodation and a tour leader.' },
        { q: 'Do Indonesians need a visa to watch football in Italy?', a: 'Yes. Indonesian passport holders need a Schengen visa for Italy. Apply up to six months before you travel and no later than 15 days before.' },
        { q: 'Can I pay for the trip in instalments?', a: 'Yes. You can pay an 80%, 50% or 30% deposit and the rest in stages before departure, or ask us for a custom plan.' },
        { q: 'Can I join the trip on my own?', a: 'Of course. Most people come solo and go home with a group of new friends.' },
      ],
      signoff: 'See you by the lake. Kemal',
    },
    id: {
      slug: 'como-vs-psg-liga-champions',
      category: 'Panduan hari pertandingan',
      short: 'Como vs PSG',
      title: 'Como vs PSG: malam Liga Champions yang bikin aku rela terbang setengah dunia',
      seoTitle: 'Trip Como vs PSG 2027 dari Indonesia: Liga Champions | Kemal Sports',
      description:
        'Como menjamu Paris Saint-Germain di Stadio Sinigaglia, 20 Januari 2027. Kemal cerita kenapa ini trip paling seru musim ini, seperti apa hari pertandingan di tepi danau, dan cara ikut dari Indonesia.',
      dek: 'Stadion di tepi danau, klub yang baru pertama kali main di Liga Champions, dan PSG datang bertandang. Ini alasan aku nggak bisa melewatkan laga ini.',
      imageAlt: 'Ilustrasi: stadion sepak bola kecil dengan lampu menyala di tepi danau saat senja, dengan fans berjalan di sepanjang promenade',
      caption: 'Malam pertandingan di tepi danau. Ilustrasi.',
      answer:
        'Como vs Paris Saint-Germain digelar <strong>Rabu, 20 Januari 2027</strong> di Stadio Giuseppe Sinigaglia, tepat di tepi Danau Como, di musim Liga Champions pertama dalam sejarah Como. Trip kami dari Indonesia <strong>mulai dari Rp 44.000.000 per orang</strong>, sudah termasuk tiket pertandingan, pesawat, akomodasi dan tour leader.',
      body: `
<p>Setiap musim selalu ada satu laga yang aku lingkari duluan. Untuk 2027, itu bukan final dan bukan derby. Itu Como lawan PSG di kandang Como.</p>
<p>Kalau kamu baru mulai nonton Serie A, Como mungkin kelihatan seperti klub baru. Padahal bukan. Mereka klub tua yang bertahun-tahun di divisi bawah, balik lagi ke Serie A, dan sekarang, di musim Liga Champions pertama mereka, bisa menjamu salah satu tim terkaya di Eropa di stadion yang praktis ada di atas air.</p>

<h2>Stadion kecil, malam yang besar</h2>
<p>Stadio Giuseppe Sinigaglia bukan San Siro. Kecil, tua, dan danaunya ada tepat di belakang salah satu tribun. Supaya memenuhi standar UEFA musim ini, stadionnya direnovasi dalam sekitar 90 hari. Ingat itu kalau ada yang bilang renovasi di Jakarta “paling dua minggu kok”.</p>
<p>Yang aku suka dari stadion seperti ini: kamu dekat dengan semuanya. Kedengaran pemain ngobrol. Kerasa suara fans tamu. Kamu bukan nonton bola lewat layar raksasa di dalam stadion, kamu benar-benar nonton bola.</p>

<h2>Hari pertandingan bareng kami</h2>
<p>Aku nggak suka trip yang isinya cuma hotel dan stadion. Jadi hari pertandingan di trip ini seperti ini:</p>
<ul>
  <li><strong>Naik perahu menyeberangi danau.</strong> Siangnya kita ke danau, karena ke Como tanpa naik perahu itu rugi.</li>
  <li><strong>Jalan kaki bareng ke stadion.</strong> Satu rombongan, syal di leher, kota mulai penuh fans.</li>
  <li><strong>Selepas laga di tepi danau.</strong> Menang, kalah atau seri, kita duduk di tepi danau dan debat soal pertandingannya. Itu separuh serunya.</li>
</ul>

<h2>Nggak harus fans Como</h2>
<p>Jujur, kebanyakan yang tanya soal trip ini bukan fans Como. Ada yang Milanisti, Interisti, Juventini, fans Arsenal, United, macam-macam. Mereka tertarik karena ceritanya langka: klub kecil tepi danau lawan klub raksasa, di kompetisi yang belum pernah Como ikuti.</p>
<p>Aku nggak bisa janji soal susunan pemain. Skuad PSG di bulan Januari ya apa adanya nanti. Yang bisa aku janjikan: atmosfer malam-malam Liga Champions pertama sebuah klub itu spesial, dan cuma bisa dilihat sekali.</p>

<h2>Hal-hal praktis</h2>
<p>Como sekitar satu jam naik kereta dari Milan, jadi biasanya kita terbang lewat Milan. Januari di Italia utara dingin, malam bisa mendekati nol derajat. Bawa baju berlapis yang beneran, bukan cuma jaket buat ke mal.</p>
<p>Pemegang paspor Indonesia butuh <strong>visa Schengen</strong>. Aku tulis panduan terpisah soal ini: <a href="/id/jurnal/nonton-bola-di-eropa-dari-indonesia">tiket, visa dan biaya asli trip bola ke Eropa</a>.</p>

<h2>Jadikan Como Week</h2>
<p>Tujuh hari kemudian, <strong>27 Januari 2027</strong>, Como main melawan <strong>FC Barcelona di Camp Nou yang baru direnovasi</strong>. Dua negara, dua malam Liga Champions, satu minggu. Kalau bisa dapat cuti, itu trip yang aku pilih. Tanyakan soal Como Week waktu kamu chat kami.</p>
`,
      trip: {
        comp: 'Liga Champions UEFA',
        date: 'Rabu, 20 Jan 2027',
        name: 'Como vs Paris Saint-Germain',
        venue: 'Stadio Giuseppe Sinigaglia, Danau Como',
        price: 'Mulai dari Rp 44.000.000 per orang',
        wa: 'Halo Avi, saya mau booking trip Como vs PSG (20 Jan 2027).',
      },
      faq: [
        { q: 'Kapan Como vs PSG?', a: 'Rabu, 20 Januari 2027, di Stadio Giuseppe Sinigaglia, Como, Italia. Jam kick-off dikonfirmasi UEFA menjelang hari pertandingan.' },
        { q: 'Berapa harga trip Como vs PSG Kemal Sports?', a: 'Mulai dari Rp 44.000.000 per orang, termasuk tiket pertandingan, pesawat, akomodasi dan tour leader.' },
        { q: 'Apakah orang Indonesia butuh visa untuk nonton bola di Italia?', a: 'Ya. Pemegang paspor Indonesia butuh visa Schengen untuk Italia. Ajukan paling cepat enam bulan dan paling lambat 15 hari sebelum berangkat.' },
        { q: 'Bisa bayar trip dengan cicilan?', a: 'Bisa. Pilih DP 80%, 50% atau 30% lalu lunasi bertahap sebelum berangkat, atau minta skema khusus ke kami.' },
        { q: 'Boleh ikut trip sendirian?', a: 'Tentu. Kebanyakan peserta datang sendiri dan pulang dengan teman-teman baru.' },
      ],
      signoff: 'Sampai ketemu di tepi danau. Kemal',
    },
  },

  {
    key: 'milan-derby',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/journal-milan-derby.jpg', width: 1200, height: 806 },
    en: {
      slug: 'inter-vs-ac-milan-derby-della-madonnina-trip',
      category: 'Match-day guide',
      short: 'Inter vs AC Milan',
      title: 'Inter vs AC Milan: why the Derby della Madonnina is the one game every fan should see live',
      seoTitle: 'Inter vs AC Milan Derby 2027 Trip from Indonesia | Kemal Sports',
      description:
        'The Derby della Madonnina at San Siro, weekend of 14–15 February 2027. Kemal on the choreographies, how the derby splits Milan in half, and what our hosted trip from Indonesia includes.',
      dek: 'One city, one stadium, two clubs, and two curvas trying to out-sing each other. This is the game I tell people to see before anything else in Italy.',
      imageAlt: 'Illustration: a giant fan choreography covering one end of a huge floodlit stadium before kick-off',
      caption: 'Choreography before kick-off at a big Italian derby. Illustration.',
      answer:
        'The Derby della Madonnina between Inter and AC Milan is scheduled for the <strong>weekend of 14–15 February 2027</strong> at Stadio San Siro, Milan. Serie A confirms the exact date and kick-off closer to match day. Our hosted trip from Indonesia starts from <strong>Rp 39,000,000 per person</strong> and includes a pre-derby podcast special recorded in Milan, a San Siro and Duomo tour, and the match.',
      body: `
<p>People ask me which single football match they should see live if they only ever go once. My answer is always the same: the Milan derby.</p>
<p>Not because the football is always beautiful. Sometimes it is a nervous 1–0. It is because nowhere else do two big clubs share one stadium, one city and decades of history, and then meet twice a season to decide who owns the city for the next six months.</p>

<h2>One stadium, two homes</h2>
<p>Inter and AC Milan both play at San Siro. On derby day, the stadium is split: Inter’s ultras in the <strong>Curva Nord</strong>, Milan’s in the <strong>Curva Sud</strong>. Same seats they sit in every other week, just facing their rivals across the pitch.</p>
<p>In Indonesia we know rivalries. But imagine your biggest rival also being your landlord’s other tenant. That is the Derby della Madonnina.</p>

<h2>Get there early for the choreography</h2>
<p>If you remember one tip from this post, make it this one: <strong>be in your seat well before kick-off</strong>. Both curvas prepare huge choreographies, thousands of cards and banners that turn a whole end of the stadium into one picture. It lasts a few minutes. If you are still queuing for a panini, you miss it. I will be the annoying tour leader hurrying everyone in.</p>

<h2>What we do in Milan</h2>
<ul>
  <li><strong>A pre-derby podcast special, recorded in Milan.</strong> We do it there, with the city buzzing. If you are on the trip, you are in the room.</li>
  <li><strong>San Siro and Duomo tour.</strong> The stadium before it fills up, and the cathedral the derby is named after. “Madonnina” is the little golden statue of the Virgin Mary on top of the Duomo.</li>
  <li><strong>Choreography, kick-off, final whistle.</strong> Then the long walk out with 70,000-odd people, half of them very happy.</li>
</ul>

<h2>About the date</h2>
<p>Serie A sets exact dates and kick-off times only a few weeks ahead, because of TV schedules. So right now the derby is set for the <strong>weekend of 14–15 February 2027</strong>. We plan the trip around that weekend and keep everyone updated the moment the league confirms it.</p>

<h2>Practical bits</h2>
<p>February in Milan is cold and often grey. Layers, a proper jacket, and a scarf, even if it is not in club colours. You will need a <strong>Schengen visa</strong>. I put everything about visas, tickets and costs in one place: <a href="/journal/european-football-trip-from-indonesia-tickets-visa-cost">watching football in Europe from Indonesia</a>.</p>
<p>And yes, you can come even if you support neither club. Plenty of people on our trips are neutral. By the end of the night, nobody is neutral.</p>
`,
      trip: {
        comp: 'Serie A · Derby della Madonnina',
        date: '14–15 Feb 2027',
        name: 'Inter vs AC Milan',
        venue: 'Stadio San Siro, Milan',
        price: 'From Rp 39,000,000 per person',
        wa: 'Hi Avi, I want to book the Inter vs AC Milan derby trip (Feb 2027).',
      },
      faq: [
        { q: 'When is the Milan derby in 2027?', a: 'The Derby della Madonnina is scheduled for the weekend of 14–15 February 2027 at San Siro. Serie A confirms the exact date and kick-off a few weeks ahead.' },
        { q: 'How much is the Kemal Sports Milan derby trip?', a: 'It starts from Rp 39,000,000 per person and includes the match, a San Siro and Duomo tour, and a pre-derby podcast special recorded in Milan.' },
        { q: 'Where do Inter and Milan fans sit at San Siro?', a: 'Inter’s ultras are in the Curva Nord and Milan’s are in the Curva Sud. Both prepare choreographies before kick-off.' },
        { q: 'Do I need to support Inter or Milan to join?', a: 'No. Many people on our trips are neutral fans who just want to see the derby live.' },
        { q: 'Do I need a visa for Italy?', a: 'Yes, Indonesian passport holders need a Schengen visa. Apply up to six months and no later than 15 days before travel.' },
      ],
      signoff: 'Forza whoever you like. See you at San Siro. Kemal',
    },
    id: {
      slug: 'derby-della-madonnina-inter-vs-milan',
      category: 'Panduan hari pertandingan',
      short: 'Inter vs AC Milan',
      title: 'Inter vs AC Milan: kenapa Derby della Madonnina wajib ditonton langsung minimal sekali seumur hidup',
      seoTitle: 'Trip Derby Inter vs AC Milan 2027 dari Indonesia | Kemal Sports',
      description:
        'Derby della Madonnina di San Siro, akhir pekan 14–15 Februari 2027. Kemal cerita soal koreografi, derby yang membelah Milan jadi dua, dan isi trip kami dari Indonesia.',
      dek: 'Satu kota, satu stadion, dua klub, dan dua curva yang saling adu suara. Ini laga yang selalu aku sarankan ditonton duluan di Italia.',
      imageAlt: 'Ilustrasi: koreografi raksasa fans menutupi satu sisi stadion besar dengan lampu menyala sebelum kick-off',
      caption: 'Koreografi sebelum kick-off di derby besar Italia. Ilustrasi.',
      answer:
        'Derby della Madonnina antara Inter dan AC Milan dijadwalkan pada <strong>akhir pekan 14–15 Februari 2027</strong> di Stadio San Siro, Milan. Tanggal pasti dan jam kick-off dikonfirmasi Serie A menjelang hari pertandingan. Trip kami dari Indonesia <strong>mulai dari Rp 39.000.000 per orang</strong>, termasuk podcast spesial jelang derby yang direkam di Milan, tur San Siro dan Duomo, serta pertandingannya.',
      body: `
<p>Banyak yang tanya ke aku: kalau cuma bisa nonton satu laga sepak bola secara langsung seumur hidup, pilih yang mana? Jawabanku selalu sama: derby Milan.</p>
<p>Bukan karena sepak bolanya selalu cantik. Kadang cuma 1–0 yang tegang. Tapi nggak ada tempat lain di mana dua klub besar berbagi satu stadion, satu kota dan puluhan tahun sejarah, lalu ketemu dua kali semusim untuk menentukan siapa yang “punya” kota itu enam bulan ke depan.</p>

<h2>Satu stadion, dua rumah</h2>
<p>Inter dan AC Milan sama-sama main di San Siro. Saat derby, stadionnya terbelah: ultras Inter di <strong>Curva Nord</strong>, ultras Milan di <strong>Curva Sud</strong>. Kursi yang sama dengan minggu-minggu biasa, cuma sekarang berhadapan dengan rivalnya di seberang lapangan.</p>
<p>Di Indonesia kita paham soal rivalitas. Tapi bayangkan rival terbesarmu juga ngontrak di rumah yang sama. Itulah Derby della Madonnina.</p>

<h2>Datang lebih awal demi koreografi</h2>
<p>Kalau cuma ingat satu tips dari tulisan ini, ingat yang ini: <strong>sudah duduk jauh sebelum kick-off</strong>. Kedua curva menyiapkan koreografi raksasa, ribuan kartu dan spanduk yang mengubah satu sisi stadion jadi satu gambar. Cuma beberapa menit. Kalau kamu masih antre beli panini, lewat. Aku bakal jadi tour leader yang bawel nyuruh semua masuk.</p>

<h2>Yang kita lakukan di Milan</h2>
<ul>
  <li><strong>Podcast spesial jelang derby, direkam di Milan.</strong> Kita rekam di sana, saat kota lagi ramai-ramainya. Kalau kamu ikut trip, kamu ada di ruangan itu.</li>
  <li><strong>Tur San Siro dan Duomo.</strong> Stadionnya sebelum penuh, dan katedral yang jadi asal nama derby ini. “Madonnina” adalah patung emas kecil Bunda Maria di puncak Duomo.</li>
  <li><strong>Koreografi, kick-off, peluit akhir.</strong> Lalu jalan keluar bareng puluhan ribu orang, setengahnya lagi senang banget.</li>
</ul>

<h2>Soal tanggal</h2>
<p>Serie A baru menetapkan tanggal dan jam kick-off pasti beberapa minggu sebelumnya, karena jadwal siaran TV. Jadi saat ini derby dijadwalkan pada <strong>akhir pekan 14–15 Februari 2027</strong>. Kami susun trip di sekitar akhir pekan itu dan langsung kabari semua peserta begitu liga mengonfirmasi.</p>

<h2>Hal-hal praktis</h2>
<p>Februari di Milan dingin dan sering mendung. Bawa baju berlapis, jaket yang layak dan syal, meski bukan warna klub. Kamu butuh <strong>visa Schengen</strong>. Semua soal visa, tiket dan biaya aku kumpulkan di sini: <a href="/id/jurnal/nonton-bola-di-eropa-dari-indonesia">nonton bola di Eropa dari Indonesia</a>.</p>
<p>Dan ya, kamu tetap bisa ikut meski bukan fans keduanya. Banyak peserta trip kami netral. Tapi di akhir malam, nggak ada yang netral lagi.</p>
`,
      trip: {
        comp: 'Serie A · Derby della Madonnina',
        date: '14–15 Feb 2027',
        name: 'Inter vs AC Milan',
        venue: 'Stadio San Siro, Milan',
        price: 'Mulai dari Rp 39.000.000 per orang',
        wa: 'Halo Avi, saya mau booking trip derby Inter vs AC Milan (Feb 2027).',
      },
      faq: [
        { q: 'Kapan derby Milan 2027?', a: 'Derby della Madonnina dijadwalkan akhir pekan 14–15 Februari 2027 di San Siro. Tanggal pasti dan jam kick-off dikonfirmasi Serie A beberapa minggu sebelumnya.' },
        { q: 'Berapa harga trip derby Milan Kemal Sports?', a: 'Mulai dari Rp 39.000.000 per orang, termasuk pertandingan, tur San Siro dan Duomo, serta podcast spesial jelang derby di Milan.' },
        { q: 'Di mana fans Inter dan Milan duduk di San Siro?', a: 'Ultras Inter di Curva Nord dan ultras Milan di Curva Sud. Keduanya menyiapkan koreografi sebelum kick-off.' },
        { q: 'Harus fans Inter atau Milan untuk ikut?', a: 'Nggak. Banyak peserta kami fans netral yang cuma ingin merasakan derby secara langsung.' },
        { q: 'Butuh visa untuk ke Italia?', a: 'Ya, pemegang paspor Indonesia butuh visa Schengen. Ajukan paling cepat enam bulan dan paling lambat 15 hari sebelum berangkat.' },
      ],
      signoff: 'Forza siapa pun jagoanmu. Sampai ketemu di San Siro. Kemal',
    },
  },

  {
    key: 'tickets-visa-cost',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/trip-airport.jpg', width: 1000, height: 750 },
    en: {
      slug: 'european-football-trip-from-indonesia-tickets-visa-cost',
      category: 'Fan questions',
      short: 'Tickets, visa and cost',
      title: 'Watching football in Europe from Indonesia: tickets, visa and what it really costs',
      seoTitle: 'Football Trip to Europe from Indonesia: Tickets, Schengen Visa & Cost',
      description:
        'How Indonesian fans get Champions League and Serie A tickets, how the Schengen visa works for a football trip, and what a European match trip really costs. Straight answers from Kemal.',
      dek: 'The three questions I get in my DMs every single week, answered properly in one place.',
      imageAlt: 'Kemal Palevi and travellers at the airport on departure day',
      caption: 'Departure day with the Kemal Sports squad.',
      answer:
        'To watch a match in Europe from Indonesia you need three things: a <strong>genuine ticket</strong> from the club or an official seller, a <strong>Schengen visa</strong> for countries like Italy and Spain (apply up to six months and at least 15 days before travel), and a budget for flights, a place to stay and getting around. A hosted Kemal Sports trip bundles all of it, <strong>from Rp 32,500,000 per person</strong>, and can be paid in stages.',
      body: `
<p>Every week someone messages me some version of: “Bang, I want to watch my team in Europe. Where do I even start?” Fair question. It looks complicated from Jakarta. It is less complicated than it looks, but there are a few ways to get burned. So here is everything in one place.</p>

<h2>1. Tickets: the part where people get scammed</h2>
<p>For Champions League nights and big Serie A games, clubs sell to their members and season-ticket holders first. By the time general sale opens, a lot is already gone. That gap is where the fake sellers live: Instagram accounts, “friend of a friend” offers, screenshots of tickets that do not exist.</p>
<p>My rules are simple:</p>
<ul>
  <li>Buy from the <strong>club’s official ticket office</strong> or an <strong>official, authorised seller</strong>. Nothing else.</li>
  <li>Many Italian clubs put the buyer’s name on the ticket and check it against your passport at the gate. A ticket in someone else’s name can get you turned away.</li>
  <li>If the price looks too good, or the seller wants a bank transfer to a personal account, walk away.</li>
</ul>
<p>On our trips, once your deposit is in, <strong>we buy your ticket for you</strong>. You do not have to fight the ticket website at 3am Jakarta time.</p>

<h2>2. The Schengen visa, step by step</h2>
<p>Italy and Spain are both in the Schengen area, so one Schengen visa covers both. A few things that trip people up:</p>
<ul>
  <li><strong>Where to apply:</strong> at the country where you spend the most nights. If it is equal, the country you enter first.</li>
  <li><strong>When:</strong> you can apply up to <strong>six months</strong> before travel, and no later than <strong>15 days</strong> before. Standard processing is about 15 days, but it can take longer in busy season. Do not leave it to the last month.</li>
  <li><strong>Passport:</strong> valid for at least three months after you leave Europe, issued in the last ten years, with at least two blank pages.</li>
  <li><strong>Travel insurance</strong> covering at least €30,000 of medical costs for the whole trip.</li>
  <li><strong>Proof you will come home and can pay:</strong> recent bank statements, a letter from your employer or business documents, plus your flight and accommodation booking.</li>
  <li><strong>Fee:</strong> €90 for adults, plus the service fee at the visa application centre.</li>
</ul>
<p>When you travel with us, we give you the trip documents the embassy wants to see, like the itinerary and accommodation booking, and help you check your file before you submit.</p>

<h2>3. What it really costs</h2>
<p>I will not pretend a European football trip is cheap. The big costs are the flight, the ticket, and where you sleep. Then food, trains, and the scarf you swear you will not buy and then buy.</p>
<p>Our 2027 football trips start from:</p>
<ul>
  <li><a href="/journal/como-vs-psg-champions-league-trip">Como vs PSG</a>, 20 Jan 2027: from Rp 44,000,000</li>
  <li>FC Barcelona vs Como, 27 Jan 2027: from Rp 32,500,000</li>
  <li><a href="/journal/inter-vs-ac-milan-derby-della-madonnina-trip">Inter vs AC Milan</a>, 14–15 Feb 2027: from Rp 39,000,000</li>
</ul>
<p>That includes the match ticket, flights, accommodation and a tour leader. Visa fees and some meals are on you.</p>

<h2>4. You do not have to pay it all at once</h2>
<p>Every trip can be paid in stages. You can put down <strong>80%</strong>, <strong>50%</strong> or <strong>30%</strong> as a deposit and pay the rest in instalments before departure. If none of that fits, message us and we will work out something that does.</p>

<h2>My honest advice</h2>
<p>Go with people. Football in a stadium full of strangers is great. Football with a group you have been eating and joking with all week is better. And pack for the weather, not for the photos. January and February in Italy are cold.</p>
`,
      trip: {
        comp: 'Kemal Sports Travel · 2027',
        date: 'Jan – Feb 2027',
        name: 'Three European football trips',
        venue: 'Como · Barcelona · Milan',
        price: 'From Rp 32,500,000 per person',
        wa: 'Hi Avi, I want to ask about the 2027 European football trips.',
      },
      faq: [
        { q: 'How do Indonesians get Champions League tickets?', a: 'Buy only from the club’s official ticket office or an authorised seller. Big matches sell to members first, so general sale is limited. On a Kemal Sports trip, we buy your ticket once your deposit is paid.' },
        { q: 'When should I apply for a Schengen visa for a football trip?', a: 'You can apply up to six months before travel and no later than 15 days before. Apply early, because processing can take longer in busy periods.' },
        { q: 'How much does the Schengen visa cost?', a: 'The visa fee is €90 for adults, plus a service fee at the visa application centre.' },
        { q: 'How much does a football trip to Europe cost from Indonesia?', a: 'Kemal Sports 2027 football trips start from Rp 32,500,000 per person, including the match ticket, flights, accommodation and a tour leader.' },
        { q: 'Can I pay a football trip in instalments?', a: 'Yes. Pay an 80%, 50% or 30% deposit and the rest in stages before departure, or ask for a custom plan.' },
      ],
      signoff: 'Any other question, just message us. Kemal',
    },
    id: {
      slug: 'nonton-bola-di-eropa-dari-indonesia',
      category: 'Pertanyaan fans',
      short: 'Tiket, visa dan biaya',
      title: 'Nonton bola di Eropa dari Indonesia: tiket, visa dan biaya sebenarnya',
      seoTitle: 'Nonton Bola di Eropa dari Indonesia: Tiket, Visa Schengen & Biaya',
      description:
        'Cara fans Indonesia dapat tiket Liga Champions dan Serie A, cara kerja visa Schengen untuk trip bola, dan berapa biaya sebenarnya. Jawaban langsung dari Kemal.',
      dek: 'Tiga pertanyaan yang masuk ke DM aku setiap minggu, dijawab tuntas di satu tempat.',
      imageAlt: 'Kemal Palevi dan peserta trip di bandara saat hari keberangkatan',
      caption: 'Hari keberangkatan bareng rombongan Kemal Sports.',
      answer:
        'Untuk nonton bola di Eropa dari Indonesia kamu butuh tiga hal: <strong>tiket asli</strong> dari klub atau penjual resmi, <strong>visa Schengen</strong> untuk negara seperti Italia dan Spanyol (ajukan paling cepat enam bulan dan paling lambat 15 hari sebelum berangkat), dan budget untuk pesawat, penginapan dan transportasi. Trip Kemal Sports sudah mencakup semuanya, <strong>mulai dari Rp 32.500.000 per orang</strong>, dan bisa dicicil.',
      body: `
<p>Tiap minggu ada yang chat aku dengan pertanyaan yang mirip: “Bang, aku pengen nonton tim kesayanganku di Eropa. Mulainya dari mana?” Pertanyaan yang wajar. Dari Jakarta kelihatannya ribet. Aslinya nggak seribet itu, tapi ada beberapa jebakan. Jadi ini semuanya di satu tempat.</p>

<h2>1. Tiket: bagian yang paling sering kena tipu</h2>
<p>Untuk malam Liga Champions dan laga besar Serie A, klub menjual tiket ke member dan pemegang tiket musiman duluan. Pas penjualan umum dibuka, banyak yang sudah habis. Celah itulah tempat penjual palsu beraksi: akun Instagram, tawaran “temannya teman”, screenshot tiket yang nggak pernah ada.</p>
<p>Aturanku sederhana:</p>
<ul>
  <li>Beli dari <strong>loket tiket resmi klub</strong> atau <strong>penjual resmi yang ditunjuk</strong>. Selain itu, jangan.</li>
  <li>Banyak klub Italia mencantumkan nama pembeli di tiket dan mencocokkannya dengan paspor di pintu masuk. Tiket atas nama orang lain bisa bikin kamu ditolak masuk.</li>
  <li>Kalau harganya terlalu murah, atau penjual minta transfer ke rekening pribadi, tinggalkan.</li>
</ul>
<p>Di trip kami, begitu DP masuk, <strong>kami yang belikan tiketmu</strong>. Kamu nggak perlu begadang rebutan tiket jam 3 pagi waktu Jakarta.</p>

<h2>2. Visa Schengen, langkah demi langkah</h2>
<p>Italia dan Spanyol sama-sama negara Schengen, jadi satu visa Schengen berlaku untuk keduanya. Beberapa hal yang sering bikin orang salah langkah:</p>
<ul>
  <li><strong>Di mana mengajukan:</strong> di negara tempat kamu menginap paling lama. Kalau sama, di negara yang pertama kamu masuki.</li>
  <li><strong>Kapan:</strong> paling cepat <strong>enam bulan</strong> dan paling lambat <strong>15 hari</strong> sebelum berangkat. Proses standarnya sekitar 15 hari, tapi bisa lebih lama di musim ramai. Jangan tunggu bulan terakhir.</li>
  <li><strong>Paspor:</strong> masih berlaku minimal tiga bulan setelah kamu meninggalkan Eropa, diterbitkan dalam sepuluh tahun terakhir, dengan minimal dua halaman kosong.</li>
  <li><strong>Asuransi perjalanan</strong> dengan pertanggungan medis minimal €30.000 selama perjalanan.</li>
  <li><strong>Bukti kamu akan pulang dan mampu membiayai perjalanan:</strong> rekening koran terbaru, surat keterangan kerja atau dokumen usaha, plus booking pesawat dan penginapan.</li>
  <li><strong>Biaya:</strong> €90 untuk dewasa, ditambah biaya layanan di pusat pengajuan visa.</li>
</ul>
<p>Kalau ikut trip kami, kami berikan dokumen trip yang diminta kedutaan, seperti itinerary dan bukti akomodasi, dan bantu cek berkasmu sebelum diajukan.</p>

<h2>3. Biaya sebenarnya</h2>
<p>Aku nggak akan pura-pura trip bola ke Eropa itu murah. Biaya terbesar ada di pesawat, tiket dan penginapan. Lalu makan, kereta, dan syal yang kamu janji nggak akan beli tapi akhirnya beli juga.</p>
<p>Trip sepak bola kami di 2027 mulai dari:</p>
<ul>
  <li><a href="/id/jurnal/como-vs-psg-liga-champions">Como vs PSG</a>, 20 Jan 2027: mulai Rp 44.000.000</li>
  <li>FC Barcelona vs Como, 27 Jan 2027: mulai Rp 32.500.000</li>
  <li><a href="/id/jurnal/derby-della-madonnina-inter-vs-milan">Inter vs AC Milan</a>, 14–15 Feb 2027: mulai Rp 39.000.000</li>
</ul>
<p>Sudah termasuk tiket pertandingan, pesawat, akomodasi dan tour leader. Biaya visa dan sebagian makan ditanggung sendiri.</p>

<h2>4. Nggak harus bayar sekaligus</h2>
<p>Semua trip bisa dibayar bertahap. Kamu bisa bayar DP <strong>80%</strong>, <strong>50%</strong> atau <strong>30%</strong> lalu lunasi sisanya dengan cicilan sebelum berangkat. Kalau nggak ada yang cocok, chat kami dan kita cari skema yang pas.</p>

<h2>Saran jujur dari aku</h2>
<p>Berangkatlah bareng orang lain. Nonton bola di stadion penuh orang asing itu seru. Nonton bola bareng rombongan yang seminggu ini makan dan bercanda bareng kamu, jauh lebih seru. Dan siapkan baju untuk cuacanya, bukan untuk fotonya. Januari dan Februari di Italia itu dingin.</p>
`,
      trip: {
        comp: 'Kemal Sports Travel · 2027',
        date: 'Jan – Feb 2027',
        name: 'Tiga trip sepak bola Eropa',
        venue: 'Como · Barcelona · Milan',
        price: 'Mulai dari Rp 32.500.000 per orang',
        wa: 'Halo Avi, saya mau tanya soal trip sepak bola Eropa 2027.',
      },
      faq: [
        { q: 'Bagaimana cara orang Indonesia dapat tiket Liga Champions?', a: 'Beli hanya dari loket tiket resmi klub atau penjual resmi. Laga besar dijual ke member duluan, jadi penjualan umum terbatas. Di trip Kemal Sports, kami belikan tiketmu setelah DP dibayar.' },
        { q: 'Kapan sebaiknya mengajukan visa Schengen untuk trip bola?', a: 'Paling cepat enam bulan dan paling lambat 15 hari sebelum berangkat. Ajukan lebih awal karena proses bisa lebih lama di musim ramai.' },
        { q: 'Berapa biaya visa Schengen?', a: 'Biaya visa €90 untuk dewasa, ditambah biaya layanan di pusat pengajuan visa.' },
        { q: 'Berapa biaya trip nonton bola ke Eropa dari Indonesia?', a: 'Trip sepak bola Kemal Sports 2027 mulai dari Rp 32.500.000 per orang, termasuk tiket pertandingan, pesawat, akomodasi dan tour leader.' },
        { q: 'Bisa cicil trip bola?', a: 'Bisa. Bayar DP 80%, 50% atau 30% lalu lunasi bertahap sebelum berangkat, atau minta skema khusus.' },
      ],
      signoff: 'Ada pertanyaan lain? Chat aja kami. Kemal',
    },
  },

  {
    key: 'monza-f1-2026',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/trip-monza.jpg', width: 750, height: 1000 },
    en: {
      slug: 'monza-italian-grand-prix-2026-trip-diary',
      category: 'Trip diary · F1',
      short: 'Monza F1 2026',
      title: 'Monza 2026: our Italian Grand Prix weekend with the tifosi',
      seoTitle: 'Italian Grand Prix Monza 2026 Trip Diary from Indonesia | Kemal Sports',
      description:
        'Kemal’s diary from the 2026 Italian Grand Prix at Monza: the tifosi, the track invasion, getting there from Milan, and what to know before you watch F1 at Monza from Indonesia.',
      dek: 'The Temple of Speed, a sea of red, and a group of Indonesians with a flag in the middle of it. This is what Monza is like when you are actually there.',
      imageAlt: 'Kemal Sports fans with the Indonesian flag at the Italian Grand Prix, Monza',
      caption: 'Our flag at the Italian Grand Prix, Monza, 2026.',
      answer:
        'The 2026 Italian Grand Prix ran on the <strong>weekend of 4–6 September 2026</strong> at the Autodromo Nazionale Monza, about 20 km north of Milan. It is the fastest circuit on the F1 calendar and the home race of Ferrari’s fans, the tifosi. We took a Kemal Sports group from Indonesia, flying into Milan and going to the circuit by train each day.',
      body: `
<p>I have watched a lot of Formula 1 on a laptop at 2am Jakarta time. Nothing prepares you for the noise at Monza. You do not hear the cars come past. You feel them in your chest.</p>

<h2>Why Monza is different</h2>
<p>Monza is called the <strong>Temple of Speed</strong> for a reason. It is mostly long straights, so the cars run with very little wing and hit the highest speeds of the year. The circuit sits inside a huge royal park, so between sessions you are walking under trees, which is a very strange feeling at an F1 race.</p>
<p>And then there are the tifosi. Ferrari fans treat this race like a home match. Red shirts, red flags, red everything. Even if you support another team, you get carried along by it.</p>

<h2>The track invasion</h2>
<p>This is the moment I tell everyone about. After the chequered flag, the marshals open the fences and <strong>fans walk onto the main straight</strong> to stand under the podium. Thousands of people on the actual track. We were in that crowd with our Indonesian flag, and people kept asking where we were from. That is the photo at the top of this page.</p>
<p>Tip: if you want to join it, be close to the main straight before the race ends. It fills up fast.</p>

<h2>Getting there from Milan</h2>
<p>Most people stay in Milan and take the train to Monza, then walk or take a shuttle bus to the circuit. On race day the trains are packed, so leave early. On our trip we move as one group, so nobody gets lost in the crowd.</p>

<h2>What I would tell a first-timer</h2>
<ul>
  <li><strong>Grandstand or general admission?</strong> A grandstand seat gives you a fixed spot and a view of a big screen. General admission is cheaper but you spend a lot of time looking for a gap in the fence.</li>
  <li><strong>September is still hot.</strong> Hat, sunscreen, water. Then a light jacket for the evening.</li>
  <li><strong>Visa.</strong> Italy needs a Schengen visa for Indonesian passport holders. My full guide is here: <a href="/journal/european-football-trip-from-indonesia-tickets-visa-cost">tickets, visa and cost for Europe</a>.</li>
  <li><strong>Earplugs.</strong> Seriously.</li>
</ul>

<h2>Want to come next time?</h2>
<p>We talk about every race on <strong>Podcast F1</strong> on YouTube, and we run F1 trips when the calendar lines up. If you want to be on the next Monza trip, message us and we will tell you first.</p>
`,
      trip: {
        comp: 'Formula 1 · Italian Grand Prix',
        date: '4–6 Sep 2026',
        name: 'Monza F1 trip',
        venue: 'Autodromo Nazionale Monza, Italy',
        price: null,
        wa: 'Hi Avi, I want to join the next Kemal Sports F1 trip to Monza.',
      },
      faq: [
        { q: 'When was the 2026 Italian Grand Prix?', a: 'The 2026 Italian Grand Prix was held on the weekend of 4–6 September 2026 at the Autodromo Nazionale Monza in Italy.' },
        { q: 'How do you get to Monza circuit from Milan?', a: 'Take a train from Milan to Monza, then walk or take a shuttle bus to the circuit. Leave early on race day because trains get very full.' },
        { q: 'Can fans go on the track after the race at Monza?', a: 'Yes. After the race, marshals open the fences and fans walk onto the main straight to watch the podium ceremony.' },
        { q: 'Do Indonesians need a visa to watch F1 at Monza?', a: 'Yes. Indonesian passport holders need a Schengen visa for Italy. Apply up to six months and no later than 15 days before travel.' },
        { q: 'Does Kemal Sports run F1 trips?', a: 'Yes. Kemal Sports runs hosted F1 trips from Indonesia. Message the team on WhatsApp to hear about the next one first.' },
      ],
      signoff: 'Forza whoever you like. Kemal',
    },
    id: {
      slug: 'trip-f1-monza-2026',
      category: 'Catatan trip · F1',
      short: 'F1 Monza 2026',
      title: 'Monza 2026: akhir pekan Grand Prix Italia bareng para tifosi',
      seoTitle: 'Catatan Trip F1 GP Italia Monza 2026 dari Indonesia | Kemal Sports',
      description:
        'Catatan Kemal dari Grand Prix Italia 2026 di Monza: para tifosi, momen fans turun ke lintasan, cara ke sirkuit dari Milan, dan yang perlu kamu tahu sebelum nonton F1 di Monza dari Indonesia.',
      dek: 'Temple of Speed, lautan merah, dan rombongan orang Indonesia bawa bendera di tengahnya. Begini rasanya Monza kalau kamu benar-benar ada di sana.',
      imageAlt: 'Fans Kemal Sports dengan bendera Indonesia di Grand Prix Italia, Monza',
      caption: 'Bendera kita di Grand Prix Italia, Monza, 2026.',
      answer:
        'Grand Prix Italia 2026 digelar <strong>akhir pekan 4–6 September 2026</strong> di Autodromo Nazionale Monza, sekitar 20 km di utara Milan. Ini sirkuit tercepat di kalender F1 dan balapan kandang para fans Ferrari, para tifosi. Kami membawa rombongan Kemal Sports dari Indonesia, terbang ke Milan dan naik kereta ke sirkuit setiap hari.',
      body: `
<p>Aku sudah sering nonton Formula 1 lewat laptop jam 2 pagi waktu Jakarta. Tapi nggak ada yang bisa menyiapkan kamu untuk suara di Monza. Kamu bukan cuma dengar mobilnya lewat. Kamu merasakannya di dada.</p>

<h2>Kenapa Monza beda</h2>
<p>Monza dijuluki <strong>Temple of Speed</strong> bukan tanpa alasan. Isinya kebanyakan trek lurus panjang, jadi mobil pakai sayap setipis mungkin dan mencapai kecepatan tertinggi sepanjang musim. Sirkuitnya ada di dalam taman kerajaan yang luas, jadi di sela sesi kamu jalan di bawah pepohonan. Aneh rasanya di balapan F1.</p>
<p>Lalu ada para tifosi. Fans Ferrari menganggap balapan ini seperti laga kandang. Baju merah, bendera merah, semuanya merah. Walaupun kamu dukung tim lain, kamu pasti ikut terbawa.</p>

<h2>Turun ke lintasan</h2>
<p>Ini momen yang selalu aku ceritakan. Setelah bendera finis, marshal membuka pagar dan <strong>fans berjalan ke trek lurus utama</strong> untuk berdiri di bawah podium. Ribuan orang di lintasan asli. Kami ada di kerumunan itu dengan bendera Indonesia, dan banyak yang tanya kami dari mana. Itu foto di bagian atas halaman ini.</p>
<p>Tips: kalau mau ikut, sudah dekat trek lurus utama sebelum balapan selesai. Cepat penuh.</p>

<h2>Cara ke sana dari Milan</h2>
<p>Kebanyakan orang menginap di Milan lalu naik kereta ke Monza, kemudian jalan kaki atau naik bus shuttle ke sirkuit. Di hari balapan keretanya penuh sesak, jadi berangkat pagi. Di trip kami, kita bergerak satu rombongan, jadi nggak ada yang nyasar di keramaian.</p>

<h2>Saran untuk yang pertama kali</h2>
<ul>
  <li><strong>Tribun atau general admission?</strong> Kursi tribun memberi tempat tetap dan pandangan ke layar besar. General admission lebih murah, tapi kamu bakal banyak waktu cari celah di pagar.</li>
  <li><strong>September masih panas.</strong> Topi, sunscreen, air. Lalu jaket tipis untuk malam.</li>
  <li><strong>Visa.</strong> Italia butuh visa Schengen untuk paspor Indonesia. Panduan lengkapku di sini: <a href="/id/jurnal/nonton-bola-di-eropa-dari-indonesia">tiket, visa dan biaya ke Eropa</a>.</li>
  <li><strong>Penyumbat telinga.</strong> Serius.</li>
</ul>

<h2>Mau ikut tahun depan?</h2>
<p>Kami bahas setiap balapan di <strong>Podcast F1</strong> di YouTube, dan kami buka trip F1 saat kalendernya pas. Kalau mau ikut trip Monza berikutnya, chat kami dan kamu yang dikabari duluan.</p>
`,
      trip: {
        comp: 'Formula 1 · Grand Prix Italia',
        date: '4–6 Sep 2026',
        name: 'Trip F1 Monza',
        venue: 'Autodromo Nazionale Monza, Italia',
        price: null,
        wa: 'Halo Avi, saya mau ikut trip F1 Kemal Sports berikutnya ke Monza.',
      },
      faq: [
        { q: 'Kapan Grand Prix Italia 2026?', a: 'Grand Prix Italia 2026 digelar akhir pekan 4–6 September 2026 di Autodromo Nazionale Monza, Italia.' },
        { q: 'Bagaimana cara ke sirkuit Monza dari Milan?', a: 'Naik kereta dari Milan ke Monza, lalu jalan kaki atau naik bus shuttle ke sirkuit. Berangkat pagi di hari balapan karena kereta sangat penuh.' },
        { q: 'Apakah fans boleh turun ke lintasan setelah balapan di Monza?', a: 'Boleh. Setelah balapan, marshal membuka pagar dan fans berjalan ke trek lurus utama untuk menonton upacara podium.' },
        { q: 'Apakah orang Indonesia butuh visa untuk nonton F1 di Monza?', a: 'Ya. Pemegang paspor Indonesia butuh visa Schengen untuk Italia. Ajukan paling cepat enam bulan dan paling lambat 15 hari sebelum berangkat.' },
        { q: 'Apakah Kemal Sports punya trip F1?', a: 'Ya. Kemal Sports membuka trip F1 dari Indonesia. Chat tim kami di WhatsApp supaya dikabari duluan untuk trip berikutnya.' },
      ],
      signoff: 'Forza tim favoritmu. Kemal',
    },
  },

  {
    key: 'singapore-f1-2026',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/trip-singapore.jpg', width: 800, height: 1000 },
    en: {
      slug: 'singapore-grand-prix-2026-night-race-trip-diary',
      category: 'Trip diary · F1',
      short: 'Singapore F1 2026',
      title: 'Singapore 2026: the night race that is closer to Jakarta than you think',
      seoTitle: 'Singapore Grand Prix 2026 Trip Diary: F1 Night Race from Indonesia | Kemal Sports',
      description:
        'Kemal’s diary from the 2026 Singapore Grand Prix at Marina Bay: the night race, the heat, getting around, and why it is the easiest F1 trip for Indonesian fans.',
      dek: 'A street circuit lit up in the middle of a city, a short flight from home, and no visa needed. If you have never been to an F1 race, start here.',
      imageAlt: 'Kemal Palevi and fans at the Singapore Grand Prix at night',
      caption: 'Race night at Marina Bay, Singapore, 2026.',
      answer:
        'The 2026 Singapore Grand Prix ran on the <strong>weekend of 9–11 October 2026</strong> at the Marina Bay Street Circuit. It is Formula 1’s original night race, held on city streets under floodlights. For Indonesian fans it is the easiest F1 race to reach: a short flight from Jakarta and <strong>no visa needed</strong> for Indonesian passport holders on a short visit.',
      body: `
<p>Every time someone tells me “F1 is too far and too expensive”, I tell them about Singapore. You can leave Jakarta in the morning and be at the circuit that evening.</p>

<h2>A race in the middle of a city</h2>
<p>The Marina Bay circuit runs on real city roads, past the skyscrapers and the bay. The race happens at night under floodlights, so the cars look like they are glowing. Standing by the fence with the city lights behind the track is one of the best views in the sport.</p>
<p>It is also one of the hardest races for the drivers. Lots of slow corners, walls everywhere, and the heat stays high even at night. You can see them sweating on the podium.</p>

<h2>The heat is real</h2>
<p>We are from Indonesia, so we think we can handle humidity. Then you walk around a circuit for eight hours. Drink water before you are thirsty, wear light clothes, and find the air-conditioned spots around the circuit for a break.</p>

<h2>Getting around</h2>
<p>The circuit is right in the city, so the <strong>MRT</strong> is the easiest way in and out. Several stations are close to the gates. After the race everyone leaves at the same time, so we usually wait a bit, grab food, and let the crowd go first.</p>

<h2>More than the race</h2>
<p>Your ticket also gets you into the concerts and entertainment around the circuit, so the evening does not end with the chequered flag. And it is Singapore, so the food after is a big part of the weekend. On our trips, the group dinner after the race is where everyone becomes friends.</p>

<h2>Practical bits for Indonesian fans</h2>
<ul>
  <li><strong>Visa:</strong> Indonesian passport holders do not need a visa for a short visit to Singapore. Check that your passport is valid for at least six months.</li>
  <li><strong>Tickets:</strong> buy only from the official Singapore GP ticket channels or a trusted organiser. The good grandstands sell out early.</li>
  <li><strong>Pack:</strong> light clothes, a small towel, a poncho in case of rain, and comfortable shoes.</li>
</ul>

<h2>Want to come?</h2>
<p>If you want to be on our next Singapore trip, message us. We also break down every race on <strong>Podcast F1</strong> on YouTube. And if you want the full European experience, read my <a href="/journal/monza-italian-grand-prix-2026-trip-diary">Monza 2026 diary</a>.</p>
`,
      trip: {
        comp: 'Formula 1 · Singapore Grand Prix',
        date: '9–11 Oct 2026',
        name: 'Singapore F1 trip',
        venue: 'Marina Bay Street Circuit, Singapore',
        price: null,
        wa: 'Hi Avi, I want to join the next Kemal Sports F1 trip to Singapore.',
      },
      faq: [
        { q: 'When was the 2026 Singapore Grand Prix?', a: 'The 2026 Singapore Grand Prix was held on the weekend of 9–11 October 2026 at the Marina Bay Street Circuit.' },
        { q: 'Do Indonesians need a visa for the Singapore Grand Prix?', a: 'No. Indonesian passport holders can visit Singapore for a short stay without a visa. The passport should be valid for at least six months.' },
        { q: 'How do you get to the Singapore F1 circuit?', a: 'The MRT is the easiest way. Several stations are close to the circuit gates in the Marina Bay area.' },
        { q: 'Is the Singapore Grand Prix a night race?', a: 'Yes. It is held at night under floodlights on the streets around Marina Bay.' },
        { q: 'Does Kemal Sports run trips to the Singapore Grand Prix?', a: 'Yes. Kemal Sports runs hosted F1 trips from Indonesia. Message the team on WhatsApp to hear about the next one first.' },
      ],
      signoff: 'See you under the lights. Kemal',
    },
    id: {
      slug: 'trip-f1-singapura-2026',
      category: 'Catatan trip · F1',
      short: 'F1 Singapura 2026',
      title: 'Singapura 2026: balapan malam yang lebih dekat dari Jakarta daripada yang kamu kira',
      seoTitle: 'Catatan Trip F1 GP Singapura 2026: Balapan Malam dari Indonesia | Kemal Sports',
      description:
        'Catatan Kemal dari Grand Prix Singapura 2026 di Marina Bay: balapan malam, panasnya, cara berkeliling, dan kenapa ini trip F1 paling gampang untuk fans Indonesia.',
      dek: 'Sirkuit jalan raya yang menyala di tengah kota, penerbangan singkat dari rumah, dan tanpa visa. Kalau belum pernah nonton F1 langsung, mulai dari sini.',
      imageAlt: 'Kemal Palevi dan fans di Grand Prix Singapura pada malam hari',
      caption: 'Malam balapan di Marina Bay, Singapura, 2026.',
      answer:
        'Grand Prix Singapura 2026 digelar <strong>akhir pekan 9–11 Oktober 2026</strong> di Marina Bay Street Circuit. Ini balapan malam pertama dalam sejarah Formula 1, digelar di jalan raya kota di bawah lampu sorot. Untuk fans Indonesia, ini balapan F1 paling gampang dijangkau: penerbangan singkat dari Jakarta dan <strong>tanpa visa</strong> untuk kunjungan singkat dengan paspor Indonesia.',
      body: `
<p>Setiap kali ada yang bilang “F1 itu jauh dan mahal”, aku ceritakan soal Singapura. Kamu bisa berangkat dari Jakarta pagi hari dan sudah di sirkuit sore harinya.</p>

<h2>Balapan di tengah kota</h2>
<p>Sirkuit Marina Bay memakai jalan raya kota yang asli, melewati gedung-gedung tinggi dan teluk. Balapannya malam hari di bawah lampu sorot, jadi mobil-mobilnya seperti menyala. Berdiri di pagar dengan lampu kota di belakang lintasan itu salah satu pemandangan terbaik di olahraga ini.</p>
<p>Ini juga salah satu balapan terberat buat pembalap. Banyak tikungan lambat, tembok di mana-mana, dan panasnya tetap tinggi walau malam. Kamu bisa lihat mereka basah keringat di podium.</p>

<h2>Panasnya beneran</h2>
<p>Kita orang Indonesia, jadi merasa kuat dengan lembap. Lalu kamu keliling sirkuit delapan jam. Minum sebelum haus, pakai baju tipis, dan cari tempat ber-AC di sekitar sirkuit untuk istirahat.</p>

<h2>Cara berkeliling</h2>
<p>Sirkuitnya di tengah kota, jadi <strong>MRT</strong> paling gampang untuk keluar masuk. Beberapa stasiun dekat dengan gerbang. Selesai balapan semua orang pulang bersamaan, jadi biasanya kami tunggu sebentar, cari makan, dan biarkan kerumunan lewat dulu.</p>

<h2>Bukan cuma balapan</h2>
<p>Tiketmu juga berlaku untuk konser dan hiburan di sekitar sirkuit, jadi malamnya nggak selesai di bendera finis. Dan ini Singapura, jadi makan setelahnya bagian besar dari akhir pekan. Di trip kami, makan malam rombongan setelah balapan itu momen semua orang jadi akrab.</p>

<h2>Hal praktis untuk fans Indonesia</h2>
<ul>
  <li><strong>Visa:</strong> pemegang paspor Indonesia tidak butuh visa untuk kunjungan singkat ke Singapura. Pastikan paspor masih berlaku minimal enam bulan.</li>
  <li><strong>Tiket:</strong> beli hanya dari kanal tiket resmi Singapore GP atau penyelenggara terpercaya. Tribun yang bagus cepat habis.</li>
  <li><strong>Bawa:</strong> baju tipis, handuk kecil, jas hujan ponco, dan sepatu nyaman.</li>
</ul>

<h2>Mau ikut?</h2>
<p>Kalau mau ikut trip Singapura berikutnya, chat kami. Kami juga bahas setiap balapan di <strong>Podcast F1</strong> di YouTube. Dan kalau mau pengalaman Eropa, baca <a href="/id/jurnal/trip-f1-monza-2026">catatan Monza 2026</a> aku.</p>
`,
      trip: {
        comp: 'Formula 1 · Grand Prix Singapura',
        date: '9–11 Okt 2026',
        name: 'Trip F1 Singapura',
        venue: 'Marina Bay Street Circuit, Singapura',
        price: null,
        wa: 'Halo Avi, saya mau ikut trip F1 Kemal Sports berikutnya ke Singapura.',
      },
      faq: [
        { q: 'Kapan Grand Prix Singapura 2026?', a: 'Grand Prix Singapura 2026 digelar akhir pekan 9–11 Oktober 2026 di Marina Bay Street Circuit.' },
        { q: 'Apakah orang Indonesia butuh visa untuk nonton F1 di Singapura?', a: 'Tidak. Pemegang paspor Indonesia bisa berkunjung singkat ke Singapura tanpa visa. Paspor sebaiknya berlaku minimal enam bulan.' },
        { q: 'Bagaimana cara ke sirkuit F1 Singapura?', a: 'MRT paling gampang. Beberapa stasiun dekat dengan gerbang sirkuit di kawasan Marina Bay.' },
        { q: 'Apakah Grand Prix Singapura balapan malam?', a: 'Ya. Balapannya malam hari di bawah lampu sorot, di jalan raya sekitar Marina Bay.' },
        { q: 'Apakah Kemal Sports punya trip ke Grand Prix Singapura?', a: 'Ya. Kemal Sports membuka trip F1 dari Indonesia. Chat tim kami di WhatsApp supaya dikabari duluan untuk trip berikutnya.' },
      ],
      signoff: 'Sampai ketemu di bawah lampu. Kemal',
    },
  },

  {
    key: 'sepang-2026',
    published: '2026-11-27',
    updated: '2026-11-27',
    image: { src: '/img/trip-grandstand.jpg', width: 800, height: 1000 },
    en: {
      slug: 'f1-bahrain-gp-malaysia-sepang-2026-trip-diary',
      category: 'Trip diary · F1',
      short: 'F1 Bahrain GP in Malaysia 2026',
      title: 'F1 Bahrain GP in Malaysia 2026: our weekend at Sepang',
      seoTitle: 'F1 Bahrain GP in Malaysia 2026 at Sepang: Trip Diary from Indonesia | Kemal Sports',
      description:
        'Kemal on our trip to the F1 Bahrain GP in Malaysia, held at Sepang International Circuit on 2–4 October 2026: the grandstand, the heat and rain, getting there from Kuala Lumpur, and tips for Indonesian fans.',
      dek: 'Formula 1 came back to Sepang for the first time since 2017, and it was a short flight from Jakarta. Here is what the F1 Bahrain GP in Malaysia weekend was like.',
      imageAlt: 'Kemal Sports group with the Indonesian flag in the Sepang main grandstand opposite the pit building',
      caption: 'Our group in the main grandstand at the F1 Bahrain GP in Malaysia, Sepang, 2026.',
      answer:
        'The <strong>F1 Bahrain GP in Malaysia</strong> was the 2026 Bahrain Grand Prix, moved to <strong>Sepang International Circuit</strong> and held on the <strong>weekend of 2–4 October 2026</strong>, with the race on Sunday 4 October. It was the first Formula 1 race at Sepang since the last Malaysian Grand Prix in 2017. Sepang is about 60 km south of Kuala Lumpur, next to KLIA airport, and Indonesian fans need <strong>no visa</strong> for a short visit to Malaysia.',
      body: `
<p>When people think about watching a race abroad, they think Europe. But in 2026 Formula 1 came to a circuit that is a short flight from Jakarta. The Bahrain Grand Prix moved to Sepang, and we took the Kemal Sports group. I came home wondering why more Indonesians do not do this.</p>

<h2>A Bahrain race in Malaysia?</h2>
<p>Yes, that was the official name: the <strong>F1 Bahrain GP in Malaysia</strong>. The 2026 Bahrain Grand Prix was relocated to Sepang, so it kept its name but raced in Selangor. For fans in Southeast Asia that was a gift. F1 had not raced at Sepang since the last Malaysian Grand Prix in 2017.</p>

<h2>A circuit built for watching</h2>
<p>Sepang was designed by Hermann Tilke, the same designer behind many modern F1 tracks. The main grandstand is the signature: a huge covered stand, with the long back straight and the main straight running either side of the final hairpin. From there you can see a lot of the action without moving.</p>
<p>The roof matters more than you think, because of the next point.</p>

<h2>Heat, then rain</h2>
<p>Malaysia weather in one sentence: it is very hot, and then, usually in the afternoon, it pours. That is why Sepang has given some famous wet races over the years. Bring a poncho, keep your phone in a zip bag, and do not plan anything for the moment the sky turns grey.</p>

<h2>Getting there</h2>
<p>The circuit is right next to <strong>KLIA</strong>, Kuala Lumpur’s main airport. You can stay near the airport or in the city. From the city it is around an hour by car, longer on race day with the traffic. On our trip we arrange transport as a group, so nobody is stuck waiting for a ride after the race.</p>

<h2>Why this one felt personal</h2>
<p>The Malaysian Grand Prix ran at Sepang from 1999 until 2017. For a lot of Indonesian fans of my generation, it was the closest F1 ever felt. Standing in that grandstand in October 2026, with our flag, watching F1 cars on that track again, was a moment I did not expect to get.</p>

<h2>Practical bits for Indonesian fans</h2>
<ul>
  <li><strong>Visa:</strong> Indonesian passport holders do not need a visa for a short visit to Malaysia. Passport valid for at least six months.</li>
  <li><strong>Money:</strong> Malaysian ringgit. Cards work in most places, but bring some cash for food stalls.</li>
  <li><strong>Pack:</strong> hat, sunscreen, poncho, and earplugs.</li>
</ul>

<h2>Want to come?</h2>
<p>If you want to join our next F1 trip in Asia, message us. For more racing in the region, read my <a href="/journal/singapore-grand-prix-2026-night-race-trip-diary">Singapore 2026 night race diary</a>.</p>
`,
      trip: {
        comp: 'F1 · Malaysia',
        date: '2–4 October 2026',
        name: 'F1 Bahrain GP in Malaysia',
        venue: 'Sepang International Circuit, Malaysia',
        price: null,
        wa: 'Hi Avi, I want to join the next Kemal Sports F1 trip in Asia.',
      },
      faq: [
        { q: 'What was the F1 Bahrain GP in Malaysia?', a: 'It was the 2026 Bahrain Grand Prix, relocated to Sepang International Circuit in Malaysia and held on 2–4 October 2026, with the race on Sunday 4 October.' },
        { q: 'When did F1 last race at Sepang before 2026?', a: 'The last Formula 1 race at Sepang before 2026 was the 2017 Malaysian Grand Prix. The Malaysian Grand Prix ran there from 1999 to 2017.' },
        { q: 'Where is Sepang International Circuit?', a: 'Sepang International Circuit is in Selangor, Malaysia, about 60 km south of Kuala Lumpur and next to Kuala Lumpur International Airport (KLIA).' },
        { q: 'Do Indonesians need a visa to visit Malaysia?', a: 'No. Indonesian passport holders can visit Malaysia for a short stay without a visa. The passport should be valid for at least six months.' },
        { q: 'How do you get to Sepang circuit from Kuala Lumpur?', a: 'By car or arranged transport, around an hour from the city centre and longer on race day. The circuit is close to KLIA.' },
        { q: 'Did Kemal Sports take a group to the F1 Bahrain GP in Malaysia?', a: 'Yes. Kemal Sports took a group of Indonesian fans to Sepang for the 2026 race weekend. Message the team on WhatsApp to hear about the next F1 trip first.' },
      ],
      signoff: 'See you in the grandstand. Kemal',
    },
    id: {
      slug: 'trip-f1-bahrain-gp-malaysia-sepang-2026',
      category: 'Catatan trip · F1',
      short: 'F1 Bahrain GP in Malaysia 2026',
      title: 'F1 Bahrain GP in Malaysia 2026: akhir pekan kami di Sepang',
      seoTitle: 'F1 Bahrain GP in Malaysia 2026 di Sepang: Catatan Trip dari Indonesia | Kemal Sports',
      description:
        'Kemal cerita soal trip kami ke F1 Bahrain GP in Malaysia di Sepang International Circuit, 2–4 Oktober 2026: tribun utama, panas dan hujan, cara ke sana dari Kuala Lumpur, dan tips untuk fans Indonesia.',
      dek: 'Formula 1 kembali ke Sepang untuk pertama kalinya sejak 2017, dan cuma penerbangan singkat dari Jakarta. Begini akhir pekan F1 Bahrain GP in Malaysia.',
      imageAlt: 'Rombongan Kemal Sports dengan bendera Indonesia di tribun utama Sepang, seberang gedung pit',
      caption: 'Rombongan kami di tribun utama F1 Bahrain GP in Malaysia, Sepang, 2026.',
      answer:
        '<strong>F1 Bahrain GP in Malaysia</strong> adalah Grand Prix Bahrain 2026 yang dipindah ke <strong>Sepang International Circuit</strong> dan digelar pada <strong>akhir pekan 2–4 Oktober 2026</strong>, dengan balapan hari Minggu 4 Oktober. Ini balapan Formula 1 pertama di Sepang sejak Grand Prix Malaysia terakhir tahun 2017. Sepang ada sekitar 60 km di selatan Kuala Lumpur, di sebelah bandara KLIA, dan fans Indonesia <strong>tidak butuh visa</strong> untuk kunjungan singkat ke Malaysia.',
      body: `
<p>Kalau orang membayangkan nonton balapan di luar negeri, yang terpikir Eropa. Tapi di 2026 Formula 1 datang ke sirkuit yang cuma penerbangan singkat dari Jakarta. Grand Prix Bahrain pindah ke Sepang, dan kami bawa rombongan Kemal Sports. Aku pulang dengan pertanyaan: kenapa nggak lebih banyak orang Indonesia ke sini?</p>

<h2>Balapan Bahrain di Malaysia?</h2>
<p>Ya, itu nama resminya: <strong>F1 Bahrain GP in Malaysia</strong>. Grand Prix Bahrain 2026 dipindah ke Sepang, jadi namanya tetap, tapi balapannya di Selangor. Untuk fans Asia Tenggara, ini hadiah. F1 belum pernah balapan di Sepang lagi sejak Grand Prix Malaysia terakhir tahun 2017.</p>

<h2>Sirkuit yang dibangun untuk ditonton</h2>
<p>Sepang dirancang oleh Hermann Tilke, perancang yang sama di balik banyak sirkuit F1 modern. Ciri khasnya tribun utama: tribun besar beratap, dengan trek lurus belakang dan trek lurus utama di kedua sisi tikungan hairpin terakhir. Dari situ kamu bisa lihat banyak aksi tanpa pindah tempat.</p>
<p>Atapnya lebih penting dari yang kamu kira, karena poin berikutnya.</p>

<h2>Panas, lalu hujan</h2>
<p>Cuaca Malaysia dalam satu kalimat: panas sekali, lalu biasanya sore hari hujan deras. Itulah kenapa Sepang pernah menyajikan beberapa balapan basah yang terkenal. Bawa ponco, simpan HP di plastik zip, dan jangan rencanakan apa-apa saat langit mulai abu-abu.</p>

<h2>Cara ke sana</h2>
<p>Sirkuitnya tepat di sebelah <strong>KLIA</strong>, bandara utama Kuala Lumpur. Kamu bisa menginap dekat bandara atau di kota. Dari kota sekitar satu jam naik mobil, lebih lama di hari balapan karena macet. Di trip kami, transportasi diatur untuk rombongan, jadi nggak ada yang terjebak menunggu jemputan setelah balapan.</p>

<h2>Kenapa yang ini terasa personal</h2>
<p>Grand Prix Malaysia digelar di Sepang dari 1999 sampai 2017. Untuk banyak fans Indonesia segenerasiku, itu saat F1 terasa paling dekat. Berdiri di tribun itu di Oktober 2026, bawa bendera kita, nonton mobil F1 di trek itu lagi, adalah momen yang nggak pernah aku sangka bakal datang.</p>

<h2>Hal praktis untuk fans Indonesia</h2>
<ul>
  <li><strong>Visa:</strong> pemegang paspor Indonesia tidak butuh visa untuk kunjungan singkat ke Malaysia. Paspor berlaku minimal enam bulan.</li>
  <li><strong>Uang:</strong> ringgit Malaysia. Kartu bisa dipakai di banyak tempat, tapi bawa uang tunai untuk warung makan.</li>
  <li><strong>Bawa:</strong> topi, sunscreen, ponco, dan penyumbat telinga.</li>
</ul>

<h2>Mau ikut?</h2>
<p>Kalau mau ikut trip F1 berikutnya di Asia, chat kami. Untuk balapan lain di kawasan ini, baca <a href="/id/jurnal/trip-f1-singapura-2026">catatan balapan malam Singapura 2026</a> aku.</p>
`,
      trip: {
        comp: 'F1 · Malaysia',
        date: '2–4 Oktober 2026',
        name: 'F1 Bahrain GP in Malaysia',
        venue: 'Sepang International Circuit, Malaysia',
        price: null,
        wa: 'Halo Avi, saya mau ikut trip F1 Kemal Sports berikutnya di Asia.',
      },
      faq: [
        { q: 'Apa itu F1 Bahrain GP in Malaysia?', a: 'Itu Grand Prix Bahrain 2026 yang dipindah ke Sepang International Circuit, Malaysia, dan digelar 2–4 Oktober 2026, dengan balapan hari Minggu 4 Oktober.' },
        { q: 'Kapan terakhir F1 balapan di Sepang sebelum 2026?', a: 'Balapan Formula 1 terakhir di Sepang sebelum 2026 adalah Grand Prix Malaysia 2017. Grand Prix Malaysia digelar di sana dari 1999 sampai 2017.' },
        { q: 'Di mana Sepang International Circuit?', a: 'Sepang International Circuit ada di Selangor, Malaysia, sekitar 60 km di selatan Kuala Lumpur dan dekat Bandara Internasional Kuala Lumpur (KLIA).' },
        { q: 'Apakah orang Indonesia butuh visa ke Malaysia?', a: 'Tidak. Pemegang paspor Indonesia bisa berkunjung singkat ke Malaysia tanpa visa. Paspor sebaiknya berlaku minimal enam bulan.' },
        { q: 'Bagaimana cara ke sirkuit Sepang dari Kuala Lumpur?', a: 'Naik mobil atau transportasi yang diatur, sekitar satu jam dari pusat kota dan lebih lama di hari balapan. Sirkuitnya dekat KLIA.' },
        { q: 'Apakah Kemal Sports bawa rombongan ke F1 Bahrain GP in Malaysia?', a: 'Ya. Kemal Sports membawa rombongan fans Indonesia ke Sepang untuk akhir pekan balapan 2026. Chat tim di WhatsApp supaya dikabari duluan untuk trip F1 berikutnya.' },
      ],
      signoff: 'Sampai ketemu di tribun. Kemal',
    },
  },
]

export const WA_BASE = WA
