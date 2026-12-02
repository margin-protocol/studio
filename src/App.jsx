import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { AnimatePresence, MotionConfig } from 'motion/react'

import Layout from './components/Layout.jsx'
import IntroOverlay from './components/IntroOverlay.jsx'
import Home from './pages/Home.jsx'
import Archive from './pages/Archive.jsx'
import WorkDetail from './pages/WorkDetail.jsx'
import Laboratory from './pages/Laboratory.jsx'
import Manifesto from './pages/Manifesto.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { HTML_LANG, langFromPath } from './i18n/lang.js'

// 中文路由在根目錄，英文路由在 /en 底下，兩邊共用同一組頁面元件
const routes = [
  ['', <Home />],
  ['archive', <Archive />],
  ['archive/:id', <WorkDetail />],
  ['laboratory', <Laboratory />],
  ['manifesto', <Manifesto />],
  ['contact', <Contact />],
]

export default function App() {
  const location = useLocation()
  const lang = langFromPath(location.pathname)

  // <html lang> 跟著網址語言切換
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
  }, [lang])

  return (
    // reducedMotion="user"：使用者系統開啟「減少動態」時，Motion 會停用位移類動畫
    <MotionConfig reducedMotion="user">
      <Layout>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            {routes.map(([path, element]) => (
              <Route key={path} path={`/${path}`} element={element} />
            ))}
            {routes.map(([path, element]) => (
              <Route key={`en-${path}`} path={`/en${path ? `/${path}` : ''}`} element={element} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Layout>
      <IntroOverlay />
    </MotionConfig>
  )
}
