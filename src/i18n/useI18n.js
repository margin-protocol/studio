import { useCallback } from 'react'
import { useLocation } from 'react-router'
import { strings } from './strings.js'
import { langFromPath, localizePath } from './lang.js'

/**
 * 目前語言由網址決定（/en 開頭為英文）。
 *   lang  'zh' | 'en'
 *   t     介面文字（strings.js）
 *   lp    把站內路徑換成目前語言：lp('/archive') → '/en/archive'
 */
export function useI18n() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const lp = useCallback((path) => localizePath(path, lang), [lang])
  return { lang, t: strings[lang], lp, isEn: lang === 'en' }
}
