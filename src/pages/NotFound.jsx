import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import Page from '../components/Page.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { useI18n } from '../i18n/useI18n.js'

export default function NotFound() {
  const { t, lp } = useI18n()
  usePageMeta(t.notFound.title)
  return (
    <Page>
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
        <p className="file-code text-bronze">ERROR 404 / FILE NOT FOUND</p>
        <h1 className="mt-6 font-serif text-6xl tracking-wide">NULL</h1>
        <p className="zh-title mt-4 text-lg text-muted">{t.notFound.body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to={lp('/')} className="ui-zh inline-flex min-h-11 items-center gap-2 border border-line px-4 py-2 text-muted hover:border-mist hover:text-fg">
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" /> {t.notFound.home}
          </Link>
          <Link to={lp('/archive')} className="ui-zh inline-flex min-h-11 items-center border border-line px-4 py-2 text-muted hover:border-mist hover:text-fg">
            {t.notFound.archive}
          </Link>
        </div>
      </section>
    </Page>
  )
}
