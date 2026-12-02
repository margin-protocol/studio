import { useEffect } from 'react'
import { site } from '../config/site.js'
import { HTML_LANG, OG_LOCALE, localizePath, stripLang } from '../i18n/lang.js'
import { useI18n } from '../i18n/useI18n.js'
import { strings } from '../i18n/strings.js'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** canonical 一律用結尾有斜線的網址，和 GitHub Pages 實際提供的網址一致 */
function absolute(routePath) {
  const p = routePath.replace(/^\/|\/$/g, '')
  return site.url.replace(/\/?$/, '/') + (p ? `${p}/` : '')
}

/**
 * 設定各頁的 <title>、meta description、canonical、hreflang 與分享卡資訊。
 * 第一次載入時的 SEO 由打包後的 scripts/build-seo.mjs 產生在 HTML 裡；
 * 這裡負責在站內換頁（含切換語言）時同步更新。
 */
export function usePageMeta(title, description) {
  const { lang } = useI18n()
  useEffect(() => {
    const t = strings[lang]
    const fullTitle = title ? `${title}${t.meta.titleSuffix}` : t.meta.homeTitle
    const desc =
      description ??
      (lang === 'en'
        ? `${site.name} (${site.nameZh}) — ${site.en.description} ${site.taglineEn}`
        : `${site.name} ${site.nameZh}——${site.description}`)

    document.title = fullTitle
    setMeta('meta[name="description"]', 'content', desc)
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:description"]', 'content', desc)
    setMeta('meta[property="og:locale"]', 'content', OG_LOCALE[lang])
    setMeta('meta[name="twitter:title"]', 'content', fullTitle)
    setMeta('meta[name="twitter:description"]', 'content', desc)

    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const route = stripLang(window.location.pathname.slice(basePath.length) || '/')
    const canonical = absolute(localizePath(route, lang))
    setMeta('link[rel="canonical"]', 'href', canonical)
    setMeta('meta[property="og:url"]', 'content', canonical)
    setMeta(`link[rel="alternate"][hreflang="${HTML_LANG.zh}"]`, 'href', absolute(route))
    setMeta('link[rel="alternate"][hreflang="en"]', 'href', absolute(localizePath(route, 'en')))
    setMeta('link[rel="alternate"][hreflang="x-default"]', 'href', absolute(route))
  }, [title, description, lang])
}
