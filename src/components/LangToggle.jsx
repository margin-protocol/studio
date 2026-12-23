import { Link, useLocation } from 'react-router'
import { localizePath } from '../i18n/lang.js'
import { saveLang } from '../i18n/redirect.js'
import { useI18n } from '../i18n/useI18n.js'

/**
 * 「中／EN」語言切換：連到同一頁的另一種語言（保留 ?篩選條件 與 #錨點），並記住選擇。
 */
export default function LangToggle() {
  const { lang, t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const other = lang === 'en' ? 'zh' : 'en'
  const to = `${localizePath(pathname, other)}${search}${hash}`

  const part = (code, label, htmlLang) => (
    <span lang={htmlLang} className={code === lang ? 'text-fg' : 'text-muted transition-colors group-hover:text-fg'}>
      {label}
    </span>
  )

  return (
    <Link
      to={to}
      onClick={() => saveLang(other)}
      hrefLang={other === 'en' ? 'en' : 'zh-Hant-TW'}
      aria-label={`中／EN，${t.header.switchLang}`}
      title={t.header.switchLang}
      className="tap group inline-flex h-9 items-center gap-1 rounded-full border border-line px-3 text-muted transition-colors hover:border-mist"
    >
      {part('zh', <span className="ui-zh text-xs">中</span>, 'zh-Hant-TW')}
      <span aria-hidden="true" className="text-line">／</span>
      {part('en', <span className="file-code">EN</span>, 'en')}
    </Link>
  )
}
