/**
 * 語言與網址
 * ------------------------------------------------------------
 * 中文（預設）：/archive、/manifesto…
 * 英文：        /en/archive、/en/manifesto…
 * 這支檔案不依賴 React，scripts/build-seo.mjs 與 main.jsx 也會用到。
 */

export const LANGS = ['zh', 'en']
export const DEFAULT_LANG = 'zh'
export const HTML_LANG = { zh: 'zh-Hant-TW', en: 'en' }
export const OG_LOCALE = { zh: 'zh_TW', en: 'en_US' }
export const STORAGE_KEY = 'mp-lang'

/** 從路由路徑（不含 base）判斷語言 */
export function langFromPath(path = '/') {
  return /^\/en(\/|$)/.test(path) ? 'en' : 'zh'
}

/** 去掉語言前綴：'/en/archive' → '/archive'、'/en' → '/' */
export function stripLang(path = '/') {
  const rest = path.replace(/^\/en(?=\/|$)/, '')
  return rest === '' ? '/' : rest
}

/** 把中文路徑換成指定語言：('/archive', 'en') → '/en/archive' */
export function localizePath(path, lang) {
  const p = stripLang(path.startsWith('/') ? path : `/${path}`)
  if (lang !== 'en') return p
  return p === '/' ? '/en' : `/en${p}`
}

/** 從 { zh, en } 或含 en 欄位的物件取出對應語言的值 */
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('zh' in value || 'en' in value)) {
    return value[lang] ?? value.zh
  }
  return value
}
