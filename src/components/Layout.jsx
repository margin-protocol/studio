import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useI18n } from '../i18n/useI18n.js'

export default function Layout({ children }) {
  const { t } = useI18n()
  return (
    <div className="paper-texture relative flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[80] rounded bg-mist px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skipToContent}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
