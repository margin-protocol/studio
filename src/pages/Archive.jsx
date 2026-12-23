import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Search, X } from 'lucide-react'

import Page from '../components/Page.jsx'
import PageHeading from '../components/PageHeading.jsx'
import WorkCard from '../components/WorkCard.jsx'
import { works } from '../data/works.js'
import { categories, categoryLabel, getCategory, getStatus } from '../data/taxonomy.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useI18n } from '../i18n/useI18n.js'

function matches(work, q) {
  if (!q) return true
  const cat = getCategory(work.category)
  const status = getStatus(work.status)
  // 中英文內容一起搜尋，不論在哪個語言版本都找得到
  const en = work.en ?? {}
  const haystack = [
    work.code, work.title, work.subtitle, work.summary,
    ...(work.description ?? []), ...(work.tags ?? []),
    en.title, en.subtitle, en.summary, ...(en.description ?? []), ...(en.tags ?? []),
    cat.label, cat.labelZh, status.label, status.en, status.labelEn,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
}

export default function Archive() {
  const { t, lang } = useI18n()
  usePageMeta(t.archive.title, t.archive.description)

  // 篩選條件同步到網址（?cat=narrative&q=角色），可直接分享
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? 'all'

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const results = useMemo(
    () => works.filter((w) => (cat === 'all' || w.category === cat) && matches(w, q.trim())),
    [q, cat],
  )

  const filters = [{ id: 'all', label: t.archive.all, labelZh: t.archive.all }, ...categories]

  return (
    <Page>
      <PageHeading code="01" title="ARCHIVE" titleZh={t.archive.heading}>
        <p>{t.archive.intro}</p>
      </PageHeading>

      <section aria-label={t.archive.filters} className="z-30 border-b border-line bg-bg/85 backdrop-blur-md md:sticky md:top-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label={t.archive.categories} className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = cat === f.id
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update('cat', f.id)}
                  className={`ui-zh min-h-11 border px-3.5 py-1.5 transition-colors md:min-h-0 md:px-3 ${
                    active ? 'border-mist bg-mist text-bg' : 'border-line text-muted hover:border-mist/60 hover:text-fg'
                  }`}
                >
                  {categoryLabel(f, lang)}
                </button>
              )
            })}
          </div>

          <div className="relative md:w-72">
            <label htmlFor="archive-search" className="sr-only">{t.archive.search}</label>
            <Search size={15} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="archive-search"
              type="search"
              value={q}
              onChange={(e) => update('q', e.target.value)}
              placeholder={t.archive.placeholder}
              autoComplete="off"
              className="min-h-11 w-full border border-line bg-card/60 py-2 pl-9 pr-9 text-base text-fg placeholder:text-muted focus:border-mist focus:outline-none focus-visible:ring-1 focus-visible:ring-mist md:min-h-0 md:text-sm"
            />
            {q && (
              <button
                type="button"
                onClick={() => update('q', '')}
                aria-label={t.archive.clearSearch}
                className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-muted hover:text-fg md:h-9 md:w-9"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </section>

      <section aria-label={t.archive.list} className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="ui-zh mb-8 text-muted" aria-live="polite">
          {t.archive.count(results.length)}
        </p>

        {results.length > 0 ? (
          <motion.ul layout className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((work) => (
                <motion.li
                  key={work.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <WorkCard work={work} headingLevel="h2" />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="border border-dashed border-line px-6 py-16 text-center">
            <p className="file-code text-bronze">NO MATCHING FILES</p>
            <p className="mt-3 text-muted">{t.archive.empty}</p>
            <button
              type="button"
              onClick={() => setParams(new URLSearchParams(), { replace: true })}
              className="ui-zh mt-6 min-h-11 border border-line px-4 py-2 text-muted hover:border-mist hover:text-fg"
            >
              {t.archive.clearAll}
            </button>
          </div>
        )}
      </section>
    </Page>
  )
}
