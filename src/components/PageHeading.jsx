import { useI18n } from '../i18n/useI18n.js'

/** 各分頁頂部的標題區：檔案編號 + 英文標題 + 中文標題（英文版為斜體副標）+ 說明 */
export default function PageHeading({ code, title, titleZh, children }) {
  const { isEn } = useI18n()
  return (
    <header className="relative border-b border-line">
      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <p className="file-code text-bronze">{code}</p>
        <h1 className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-serif text-[clamp(2.25rem,12vw,3rem)] leading-none tracking-[0.06em] sm:text-7xl">{title}</span>
          <span className={isEn ? 'font-serif text-2xl italic text-muted sm:text-3xl' : 'zh-title text-xl text-muted sm:text-2xl'}>
            {titleZh}
          </span>
        </h1>
        {children && <div className="mt-6 max-w-2xl font-zh text-lg tracking-[0.04em] text-muted">{children}</div>}
      </div>
    </header>
  )
}
