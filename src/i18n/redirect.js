import { STORAGE_KEY, langFromPath, localizePath } from './lang.js'

const BOT_UA =
  /bot|crawl|spider|slurp|archiver|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|discord|preview|lighthouse|headless|prerender|phantomjs/i

export function readSavedLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'en' || v === 'zh' ? v : null
  } catch {
    return null
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* 無痕模式等情況下無法儲存，忽略即可 */
  }
}

function isBot() {
  if (typeof navigator === 'undefined') return true
  if (navigator.webdriver) return true
  return BOT_UA.test(navigator.userAgent || '')
}

function prefersChinese() {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language || '']
  return list.some((l) => /^zh\b/i.test(l || ''))
}

/**
 * 第一次進站的語言判斷（在 React 繪製之前執行，不會閃一下中文）
 * - 只處理「中文網址」；英文網址永遠不轉
 * - 存過選擇：選中文 → 永遠不轉；選英文 → 轉到對應的 /en 網址
 * - 沒存過：瀏覽器語言清單完全沒有 zh 才轉到 /en
 * - 爬蟲與自動化瀏覽器（navigator.webdriver、bot UA）一律不轉
 */
export function initialLanguageRedirect(basePath) {
  if (typeof window === 'undefined') return
  const { pathname, search, hash } = window.location
  const route = pathname.startsWith(basePath) ? pathname.slice(basePath.length) || '/' : pathname
  if (langFromPath(route) !== 'zh') return
  if (isBot()) return

  const saved = readSavedLang()
  if (saved === 'zh') return
  if (saved !== 'en' && prefersChinese()) return

  let target = localizePath(route, 'en')
  // 原網址結尾有斜線（GitHub Pages 的目錄網址）就保留
  if (pathname.endsWith('/') && !target.endsWith('/')) target += '/'
  window.history.replaceState(window.history.state, '', `${basePath}${target}${search}${hash}`)
}
