import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { initialLanguageRedirect } from './i18n/redirect.js'
import './fonts.css'
import './index.css'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

// 第一次進站時依瀏覽器語言／已存的選擇決定是否改到英文版（在繪製前完成）
initialLanguageRedirect(basename)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
