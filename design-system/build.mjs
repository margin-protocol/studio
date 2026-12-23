// node design-system/build.mjs
// 1. tokens.json → tokens.css
// 2. 檢查八套配色的對比，沒過就停下來（結束代碼 1）
// 3. 把所有元件樣本拼成 index.html，可以直接用瀏覽器打開
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const read = (p) => readFileSync(join(here, p), 'utf8')
const tokens = JSON.parse(read('tokens.json'))
const themes = tokens.color.themes
const first = themes[0].id
const at = (token, theme) => (typeof token.value === 'string' ? token.value : token.value[theme])

/* ---------- 對比 ---------- */
const GROUNDS = ['mp-bg', 'mp-card', 'mp-raised']
const PAIRS = [
  ...['mp-fg', 'mp-muted', 'mp-faint', 'mp-accent', 'mp-danger', 'mp-warn'].flatMap((c) => GROUNDS.map((g) => [c, g, 4.5])),
  ...['mp-edge', 'mp-focus'].flatMap((c) => GROUNDS.map((g) => [c, g, 3])),
  ['mp-on-fill', 'mp-fill', 4.5],
  ['mp-fg', 'mp-soft', 4.5],
  ['mp-muted', 'mp-soft', 4.5],
]
const color = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t]))
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
let failed = 0
const lowest = {}
for (const { id, name } of themes) {
  for (const [fg, bg, need] of PAIRS) {
    const ratio = contrast(at(color[fg], id), at(color[bg], id))
    if (!(lowest[fg] <= ratio)) lowest[fg] = ratio
    if (ratio < need) {
      failed++
      console.error(`✗ ${name}：${fg} 放在 ${bg} 上只有 ${ratio.toFixed(2)}:1，需要 ${need}:1`)
    }
  }
}

/* ---------- tokens.css ---------- */
const lines = (list) => list.map((t) => `  --${t.name}: ${t.value};`).join('\n')
const themed = [...tokens.color.tokens, ...tokens.shadow.tokens]
const block = (id) => themed.filter((t) => id === first || typeof t.value !== 'string').map((t) => `  --${t.name}: ${at(t, id)};`).join('\n')
const css = [`/* MARGIN PROTOCOL — generated from tokens.json */`]
for (const { id, name } of themes) {
  css.push(`/* ${name} */\n${id === first ? ':root, ' : ''}[data-theme="${id}"] {\n${block(id)}\n}`)
}
const plain = ['spacing', 'radius', 'duration', 'easing', 'layer', 'target', 'breakpoint'].map((k) => lines(tokens[k].tokens)).join('\n')
const fonts = Object.entries(tokens.type.families).map(([k, v]) => `  --font-${k}: ${v};`).join('\n')
css.push(`:root {\n${plain}\n${fonts}\n}`)
for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    css.push(`.${s.name} { font-family: var(--font-${group.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}; letter-spacing: ${s.letterSpacing}; }`)
  }
}
writeFileSync(join(here, 'tokens.css'), css.join('\n') + '\n')

/* ---------- index.html ---------- */
const header = JSON.parse(read('components/bundle.js').split('\n')[0].match(/@ds-bundle: (.*) \*\//)[1])
const samples = header.components.map(({ name }) => {
  const html = read(`components/${name}/preview.html`)
  const [, group, zh, note] = html.match(/@dsCard group="([^"]+)".*?subtitle="([^"：]+)：([^"]+)"/)
  const body = html.match(/<body>([\s\S]*)<\/body>/)[1].trim()
  const pad = html.match(/\.pad\{padding:([^}]+)\}/)[1]
  return { name, group, zh, note, body: body.replace('class="mp pad"', `class="mp" data-pad style="padding:${pad}"`).replace(/data-pad style="padding:([^"]+)" style="/, 'style="padding:$1;') }
})
const fontLink = read('components/Button/preview.html').match(/<link rel="stylesheet"[^>]+>/)[0]
writeFileSync(join(here, 'index.html'), `<!doctype html>
<html lang="zh-Hant" data-theme="${first}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<title>MARGIN PROTOCOL 設計系統樣本</title>
<!-- 由 build.mjs 產生，請改 tokens.json 和 components/，不要改這一頁 -->
${fontLink}
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<style>
body{margin:0}
.ds{min-height:100vh}
.ds-bar{position:sticky;top:0;z-index:10;padding:0 max(20px,env(safe-area-inset-left,0px));background:var(--mp-bg);border-bottom:1px solid var(--mp-line)}
.ds-in{max-width:960px;margin:0 auto;padding:0 20px}
.ds section{padding:48px 0 8px;scroll-margin-top:64px}
.ds-box{margin-top:16px;border:1px solid var(--mp-line)}
.pad{padding:28px 24px}
</style>
</head>
<body>
<script src="components/bundle.js"></script>
<div class="mp ds">
<header class="ds-bar"><div class="mp-seg" id="ds-themes" role="group" aria-label="換成哪個網站的配色">
${themes.map((t, i) => `<button type="button" data-id="${t.id}" aria-pressed="${i === 0}">${t.name}</button>`).join('\n')}
</div></header>
<main class="ds-in">
<div style="padding:64px 0 24px"><h1 class="mp-display">元件<wbr>樣本</h1><p class="mp-body mp-muted">同一套規則，八個網站各自的長相。上面可以切換配色。</p></div>
${samples.map((s, i) => `<section id="${s.name}"><div class="mp-head"><span class="mp-head__no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h2 class="mp-h2">${s.zh}</h2><p class="mp-body mp-head__more">${s.note}。</p></div><div class="ds-box">${s.body}</div></section>`).join('\n')}
</main>
</div>
<script>
(function(){var bar=document.getElementById('ds-themes');function set(id){document.documentElement.dataset.theme=id;[].forEach.call(bar.children,function(b){b.setAttribute('aria-pressed',b.dataset.id===id)});MP.center(bar)}
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(b)set(b.dataset.id)});if(location.hash.indexOf('#theme=')===0)set(location.hash.slice(7))})()
</script>
</body>
</html>
`)

for (const [k, v] of Object.entries(lowest)) console.log(`${k.padEnd(11)} 最低 ${v.toFixed(2)}:1`)
console.log(failed ? `有 ${failed} 組對比沒過` : `八套配色 ${themes.length * PAIRS.length} 組對比都過了`)
process.exit(failed ? 1 : 0)
