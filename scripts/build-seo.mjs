/**
 * 打包後的 SEO 產生器（npm run build 會在 vite build 之後自動執行）
 * ------------------------------------------------------------
 * GitHub Pages 是靜態主機，單頁應用程式的子頁（例如 /studio/archive/null）
 * 原本只能靠 404.html 撐著，Google 會看到 404 狀態而不收錄。
 * 這支腳本會：
 *   1. 替每一頁產生自己的 index.html（標題、簡介、canonical、hreflang、分享卡、結構化資料）
 *      中文頁在根目錄，英文頁在 /en/ 底下（例如 /studio/en/archive/null/）
 *   2. 產生 sitemap.xml（含中英文互相對應的 xhtml:link）、llms.txt（含英文段落）
 *   3. 產生帶 noindex 的 404.html
 *
 * 新增作品只要改 src/data/works.js，這裡會自動跟上，不用動這支檔案。
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { site } from '../src/config/site.js'
import { getLink } from '../src/config/links.js'
import { works, localizeWork } from '../src/data/works.js'
import { experiments, localizeExperiment } from '../src/data/lab.js'
import { HTML_LANG, OG_LOCALE } from '../src/i18n/lang.js'
import { getCategory, getStatus } from '../src/data/taxonomy.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const base = site.url.replace(/\/?$/, '/') // https://margin-protocol.github.io/studio/
const ogImage = `${base}og-image.png`
const logo = `${base}apple-touch-icon.png`
const today = new Date().toISOString().slice(0, 10)

/* ---------- sitemap 的 lastmod：用 git 記錄的最後修改日 ---------- */
// 每一頁對應到自己的原始檔；作品頁只看 works.js 裡「那一筆作品」和它的連結最後被改的日期。
// 部署流程（deploy.yml）用 fetch-depth: 0 取得完整歷史；沒有 git 時退回打包當天。

const git = (args) => {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}
const toDate = (sec) => new Date(Number(sec) * 1000).toISOString().slice(0, 10)
const latest = (dates) => dates.filter(Boolean).sort().at(-1) || today

function fileDate(...files) {
  const t = git(['log', '-1', '--format=%ct', '--', ...files])
  return t ? toDate(t) : null
}

// git blame 指定行範圍（1 起算、含頭尾），回傳其中最新的 commit 日期
function blameDate(file, start, end) {
  const out = git(['blame', '--line-porcelain', '-L', `${start},${end}`, '--', file])
  const times = [...out.matchAll(/^committer-time (\d+)$/gm)].map((m) => Number(m[1]))
  // 尚未 commit 的行 committer-time 是現在，也一併算進去（等同今天）
  return times.length ? toDate(Math.max(...times)) : null
}

function workDate(w) {
  const worksFile = 'src/data/works.js'
  const lines = readFileSync(join(root, worksFile), 'utf8').split('\n')
  const start = lines.findIndex((l) => l.trim() === `id: '${w.id}',`)
  if (start < 0) return fileDate(worksFile)
  let end = lines.findIndex((l, i) => i > start && /^ {4}id: '/.test(l))
  if (end < 0) end = lines.findIndex((l, i) => i > start && /^\]/.test(l))
  if (end < 0) end = lines.length
  const dates = [blameDate(worksFile, start + 1, end)]
  const linksFile = 'src/config/links.js'
  const linkLines = readFileSync(join(root, linksFile), 'utf8').split('\n')
  for (const key of [w.linkKey, w.playKey].filter(Boolean)) {
    const i = linkLines.findIndex((l) => l.trim().startsWith(`${key}:`))
    if (i >= 0) dates.push(blameDate(linksFile, i + 1, i + 1))
  }
  return latest(dates)
}

const brand = `${site.name} ${site.nameZh}`

// 各語言的固定文字（中文維持原本內容；英文版放在 /en/ 底下）
const L = {
  zh: {
    htmlLang: HTML_LANG.zh,
    ogLocale: OG_LOCALE.zh,
    homeTitle: `${site.name}｜${site.nameZh}`,
    homeDescription: `${brand}——${site.description}${site.taglineEn}`,
    suffix: `｜${site.name}`,
    works: '作品',
    archive: '作品檔案館',
    archiveDescription: '瀏覽 MARGIN PROTOCOL. 的作品檔案：數位產品、互動敘事、知識系統與實驗作品。',
    lab: '實驗室',
    labDescription: '尚未正式發布的作品、互動原型、AI 實驗與創意工具的研究紀錄。',
    manifesto: '工作室宣言',
    manifestoDescription: `${site.motto}——MARGIN PROTOCOL. 的創作理念。`,
    motto: site.motto,
    contact: '聯絡與委託',
    contactDescription: '合作邀約、數位工具與網站開發、互動敘事設計、角色與世界觀創作。',
    email: '信箱',
    categoryLine: (cat, status) => `分類：${cat.labelZh}｜狀態：${status.label}`,
    visit: '前往作品',
    tagline: `${site.taglineEn} ${site.taglineZh}`,
    description: site.description,
    sep: '：',
    kind: (k) => `（${k}）`,
    noscript: '（此網站需要啟用 JavaScript 才能完整瀏覽檔案館。）',
  },
  en: {
    htmlLang: HTML_LANG.en,
    ogLocale: OG_LOCALE.en,
    homeTitle: `${site.name} | ${site.taglineEn}`,
    homeDescription: `${site.name} (${site.nameZh}) — ${site.en.description} ${site.taglineEn}`,
    suffix: ` | ${site.name}`,
    works: 'Works',
    archive: 'Archive',
    archiveDescription: 'Browse the files of MARGIN PROTOCOL.: digital products, interactive narratives, knowledge systems and experimental work.',
    lab: 'Laboratory',
    labDescription: 'Research notes on unreleased work, interactive prototypes, AI experiments and creative tools.',
    manifesto: 'Manifesto',
    manifestoDescription: `${site.en.motto} — the creative principles of MARGIN PROTOCOL.`,
    motto: site.en.motto,
    contact: 'Contact & Commissions',
    contactDescription: 'Collaborations, digital tools and web development, interactive narrative design, characters and worldbuilding.',
    email: 'E-mail',
    categoryLine: (cat, status) => `Category: ${cat.label} | Status: ${status.labelEn ?? status.en}`,
    visit: 'Visit the project',
    tagline: `${site.taglineEn} ${site.en.tagline}`,
    description: site.en.description,
    sep: ': ',
    kind: (k) => ` (${k})`,
    noscript: '(This site needs JavaScript enabled to browse the full archive.)',
  },
}

const sameAs = [
  'https://www.threads.net/@xiaxia_7575',
  'https://github.com/margin-protocol',
]

/* ---------- 小工具 ---------- */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// JSON-LD 放在 <script> 裡，要避免字串中的 </script> 提前結束標籤
const ld = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`

const url = (path) => base + path.replace(/^\//, '')
// route：不含語言前綴的路徑（例如 'archive/'）；英文版加上 en/
const routePath = (route, lang) => (lang === 'en' ? `en/${route}` : route)
const lurl = (route, lang) => url(routePath(route, lang))

const orgId = `${base}#organization`
const webId = { zh: `${base}#website`, en: `${base}en/#website` }

const organization = {
  '@type': 'Organization',
  '@id': orgId,
  name: site.name,
  alternateName: [site.nameZh, 'MARGIN PROTOCOL', 'Margin Protocol'],
  url: base,
  logo,
  image: ogImage,
  email: site.email,
  slogan: site.taglineEn,
  description: `${site.description}${site.taglineZh}`,
  foundingDate: String(site.since),
  knowsAbout: ['文學', '互動敘事', '藝術與設計', '創意程式', '數位產品', 'literature', 'interactive narrative', 'art and design', 'creative coding', 'digital products'],
  sameAs,
}

const website = (lang) => ({
  '@type': 'WebSite',
  '@id': webId[lang],
  name: site.name,
  alternateName: site.nameZh,
  url: lurl('', lang),
  inLanguage: HTML_LANG[lang],
  publisher: { '@id': orgId },
})

function breadcrumb(items, lang) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, route], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: lurl(route, lang),
    })),
  }
}

/* ---------- 每一頁的資料 ---------- */

function buildPages(lang) {
  const T = L[lang]
  const ws = works.map((w) => localizeWork(w, lang))
  const exps = experiments.map((e) => localizeExperiment(e, lang))
  const crumbs = (...items) => breadcrumb([[site.name, ''], ...items], lang)
  const inLanguage = HTML_LANG[lang]

  return [
    {
      route: '',
      title: T.homeTitle,
      description: T.homeDescription,
      lastmod: latest([fileDate('src/pages/Home.jsx', 'src/config/site.js', 'src/data/works.js')]),
      ogType: 'website',
      graph: lang === 'en' ? [organization, website('en')] : [organization, website('zh')],
      body: `
      <h1>${esc(brand)}</h1>
      <p>${esc(T.tagline)}</p>
      <p>${esc(T.description)}</p>
      <h2>${esc(T.works)}</h2>
      <ul>${ws
        .map((w) => `<li><a href="${lurl(`archive/${w.id}/`, lang)}">${esc(w.title)}</a>${T.sep}${esc(w.summary)}</li>`)
        .join('')}</ul>`,
    },
    {
      route: 'archive/',
      title: `${T.archive}${T.suffix}`,
      lastmod: latest([fileDate('src/pages/Archive.jsx', 'src/data/works.js')]),
      description: T.archiveDescription,
      graph: [
        {
          '@type': 'CollectionPage',
          name: T.archive,
          url: lurl('archive/', lang),
          inLanguage,
          isPartOf: { '@id': webId[lang] },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: ws.map((w, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: lurl(`archive/${w.id}/`, lang),
              name: w.title,
            })),
          },
        },
        crumbs([T.archive, 'archive/']),
      ],
      body: `
      <h1>${esc(T.archive)}</h1>
      <ul>${ws
        .map((w) => `<li><a href="${lurl(`archive/${w.id}/`, lang)}">${esc(w.code)} ${esc(w.title)}</a>${T.sep}${esc(w.summary)}</li>`)
        .join('')}</ul>`,
    },
    ...ws.map((w) => {
      const name = w.subtitle ? `${w.title}${lang === 'en' ? ' — ' : '｜'}${w.subtitle}` : w.title
      const ext = getLink(w.linkKey)
      const cat = getCategory(w.category)
      const source = works.find((x) => x.id === w.id)
      const route = `archive/${w.id}/`
      const image = source.ogImage ? `${base}${source.ogImage.replace(/^\//, '')}` : ogImage
      return {
        route,
        image,
        imageAlt: source.ogImage ? name : undefined,
        title: `${w.code} ${w.title}${T.suffix}`,
        description: w.summary,
        lastmod: workDate(source),
        ogType: 'article',
        graph: [
          {
            '@type': 'CreativeWork',
            name,
            alternateName: lang === 'en' ? source.title : w.subtitle || undefined,
            description: w.summary,
            abstract: w.description.join(lang === 'en' ? ' ' : ''),
            url: lurl(route, lang),
            sameAs: ext || undefined,
            genre: lang === 'en' ? cat.label : cat.labelZh,
            keywords: w.tags.join(', '),
            inLanguage,
            image,
            creator: { '@id': orgId },
            publisher: { '@id': orgId },
          },
          crumbs([T.archive, 'archive/'], [w.title, route]),
        ],
        body: `
        <h1>${esc(name)}</h1>
        <p>${esc(w.summary)}</p>
        ${w.description.map((p) => `<p>${esc(p)}</p>`).join('')}
        <p>${esc(T.categoryLine(cat, getStatus(w.status)))}</p>
        ${ext ? `<p><a href="${esc(ext)}">${esc(T.visit)}</a></p>` : ''}`,
      }
    }),
    {
      route: 'laboratory/',
      title: `${T.lab}${T.suffix}`,
      lastmod: latest([fileDate('src/pages/Laboratory.jsx', 'src/data/lab.js')]),
      description: T.labDescription,
      graph: [crumbs([T.lab, 'laboratory/'])],
      body: `
      <h1>${esc(T.lab)}</h1>
      <ul>${exps
        .map((e) => `<li>${esc(e.code)} ${esc(e.title)}${esc(T.kind(e.kind))}${T.sep}${esc(e.abstract)}</li>`)
        .join('')}</ul>`,
    },
    {
      route: 'manifesto/',
      title: `${T.manifesto}${T.suffix}`,
      lastmod: latest([fileDate('src/pages/Manifesto.jsx', 'src/config/site.js')]),
      description: T.manifestoDescription,
      graph: [crumbs([T.manifesto, 'manifesto/'])],
      body: `<h1>${esc(T.manifesto)}</h1><p>${esc(T.motto)}</p>`,
    },
    {
      route: 'contact/',
      title: `${T.contact}${T.suffix}`,
      lastmod: latest([fileDate('src/pages/Contact.jsx', 'src/config/site.js')]),
      description: T.contactDescription,
      graph: [
        {
          '@type': 'ContactPage',
          name: T.contact,
          url: lurl('contact/', lang),
          inLanguage,
          isPartOf: { '@id': webId[lang] },
          about: { '@id': orgId },
        },
        crumbs([T.contact, 'contact/']),
      ],
      body: `<h1>${esc(T.contact)}</h1><p>${esc(T.contactDescription)}</p><p>${esc(T.email)}${T.sep}<a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>`,
    },
  ].map((p) => ({ ...p, lang, path: routePath(p.route, lang) }))
}

const pages = [...buildPages('zh'), ...buildPages('en')]

/* ---------- 產生 HTML ---------- */

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function seoBlock({ route = '', lang = 'zh', title, description, ogType = 'website', graph, noindex = false, image = ogImage, imageAlt }) {
  const canonical = lurl(route, lang)
  const T = L[lang]
  const g = graph.map((n) => JSON.parse(JSON.stringify(n))) // 去掉 undefined 欄位
  const alternates = noindex
    ? []
    : [
        `<link rel="alternate" hreflang="${HTML_LANG.zh}" href="${lurl(route, 'zh')}" />`,
        `<link rel="alternate" hreflang="${HTML_LANG.en}" href="${lurl(route, 'en')}" />`,
        `<link rel="alternate" hreflang="x-default" href="${lurl(route, 'zh')}" />`,
      ]
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${canonical}" />`,
    ...alternates,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    noindex ? '' : `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt || `${brand}｜${site.taglineEn}`)}" />`,
    `<meta property="og:locale" content="${T.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${L[lang === 'en' ? 'zh' : 'en'].ogLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    g.length ? ld({ '@context': 'https://schema.org', '@graph': g }) : '',
  ]
    .filter(Boolean)
    .map((l) => `    ${l}`)
    .join('\n')
}

function render(page) {
  const lang = page.lang ?? 'zh'
  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${L[lang].htmlLang}"`)
    .replace(/[ \t]*<!-- SEO:START[\s\S]*?<!-- SEO:END -->/, seoBlock(page))
    .replace(
      /[ \t]*<!-- NOSCRIPT:START -->[\s\S]*?<!-- NOSCRIPT:END -->/,
      `    <noscript>
      <div style="padding:2rem;color:#F0EAE0;background:#17191F;font-family:serif;line-height:1.8">
        ${page.body.trim()}
        <p>${L[lang].noscript}</p>
      </div>
    </noscript>`,
    )
  if (html === template) throw new Error('找不到 SEO 標記，請確認 index.html 裡的 SEO:START / SEO:END 還在')
  return html
}

function write(rel, content) {
  const file = join(dist, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

for (const page of pages) {
  write(join(page.path, 'index.html'), render(page))
}

// 404：給 SPA 備援用，但不讓搜尋引擎收錄
write(
  '404.html',
  render({
    route: '',
    title: `找不到檔案 · File not found｜${site.name}`,
    description: L.zh.homeDescription,
    graph: [],
    noindex: true,
    body: `<h1>FILE NOT FOUND</h1><p><a href="${base}">回到 ${esc(site.name)}</a> · <a href="${base}en/">Back to ${esc(site.name)}</a></p>`,
  }),
)

/* ---------- 作品改名後的舊網址（works.js 的 aliases）→ 轉到新網址 ---------- */

for (const w of works) {
  for (const alias of w.aliases ?? []) {
    for (const lang of ['zh', 'en']) {
      const to = lurl(`archive/${w.id}/`, lang)
      const title = localizeWork(w, lang).title
      write(
        `${routePath(`archive/${alias}/`, lang)}index.html`,
        `<!doctype html><html lang="${HTML_LANG[lang]}"><head><meta charset="utf-8"><title>${esc(title)}${esc(L[lang].suffix)}</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p><a href="${to}">${esc(title)}</a></p></body></html>
`,
      )
    }
  }
}

/* ---------- sitemap.xml ---------- */

const priority = (p) => (p === '' ? '1.0' : p === 'archive/' ? '0.9' : p.startsWith('archive/') ? '0.8' : '0.6')
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(
    (p) => `  <url>
    <loc>${url(p.path)}</loc>
    <lastmod>${p.lastmod || today}</lastmod>
    <priority>${priority(p.route)}</priority>
    <xhtml:link rel="alternate" hreflang="${HTML_LANG.zh}" href="${lurl(p.route, 'zh')}" />
    <xhtml:link rel="alternate" hreflang="${HTML_LANG.en}" href="${lurl(p.route, 'en')}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${lurl(p.route, 'zh')}" />
  </url>`,
  )
  .join('\n')}
</urlset>
`,
)

/* ---------- llms.txt（給 AI 搜尋與助理看的網站說明） ---------- */

write(
  'llms.txt',
  `# ${brand}

> ${site.taglineEn} ${site.taglineZh}

${brand} 是${site.description}${site.motto}

- 官網：${base}
- 聯絡信箱：${site.email}
- Threads：@xiaxia_7575
- 所有作品皆以 ${site.name} 名義出品。

## 作品

${works
  .map((w) => {
    const ext = getLink(w.linkKey)
    return `- [${w.title}${w.subtitle ? `｜${w.subtitle}` : ''}](${url(`archive/${w.id}/`)})：${w.summary}${ext ? `（作品網址：${ext}）` : ''}`
  })
  .join('\n')}

## 實驗室

${experiments.map((e) => `- ${e.title}（${e.kind}）：${e.abstract}`).join('\n')}

## 頁面

- [作品檔案館](${url('archive/')})
- [實驗室](${url('laboratory/')})
- [工作室宣言](${url('manifesto/')})
- [聯絡與委託](${url('contact/')})

## English

${site.name} (${site.nameZh}) is ${site.en.description.replace(/^An/, 'an')} ${site.en.motto}

- English site: ${url('en/')}
- Contact: ${site.email}
- All works are published under the name ${site.name}

### Works

${works
  .map((source) => {
    const w = localizeWork(source, 'en')
    const ext = getLink(w.linkKey)
    return `- [${w.title}${w.subtitle ? ` — ${w.subtitle}` : ''}](${url(`en/archive/${w.id}/`)}): ${w.summary}${ext ? ` (Project: ${ext})` : ''}`
  })
  .join('\n')}

### Laboratory

${experiments
  .map((source) => {
    const e = localizeExperiment(source, 'en')
    return `- ${e.title} (${e.kind}): ${e.abstract}`
  })
  .join('\n')}

### Pages

- [Archive](${url('en/archive/')})
- [Laboratory](${url('en/laboratory/')})
- [Manifesto](${url('en/manifesto/')})
- [Contact & Commissions](${url('en/contact/')})
`,
)

console.log(`build-seo：已產生 ${pages.length} 個頁面（中英文）、404.html、sitemap.xml、llms.txt`)
