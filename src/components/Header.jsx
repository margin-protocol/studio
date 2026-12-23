import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems } from './navigation.js'
import { useTheme } from '../hooks/useTheme.js'
import LogoMark from './LogoMark.jsx'
import LangToggle from './LangToggle.jsx'
import { useI18n } from '../i18n/useI18n.js'

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t.header.toLight : t.header.toDark}
      title={isDark ? t.header.lightTitle : t.header.darkTitle}
      className="tap grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-mist hover:text-fg"
    >
      {isDark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
    </button>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t, lp, isEn } = useI18n()

  // 換頁時收起手機選單
  useEffect(() => setOpen(false), [pathname])

  // Esc 關閉選單
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to={lp('/')} className="group flex h-full items-center gap-2 min-[360px]:gap-3" aria-label={t.header.home}>
          <LogoMark className="h-8 w-auto transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="whitespace-nowrap font-serif text-[clamp(0.875rem,7vw-0.55rem,1.125rem)] tracking-[0.12em] text-fg sm:text-xl">
            MARGIN PROTOCOL<span className="text-mist">.</span>
          </span>
          <span lang="zh-Hant-TW" className="hidden text-xs tracking-[0.2em] text-muted sm:inline nav:hidden lg:inline">頁邊協定</span>
        </Link>

        <nav aria-label={t.header.mainNav} className="hidden nav:block">
          <ul className="flex items-center gap-1">
            {navItems.slice(1).map((item) => (
              <li key={item.to}>
                <NavLink
                  to={lp(item.to)}
                  className={({ isActive }) =>
                    `group relative block px-3 py-2 transition-colors ${
                      isActive ? 'text-fg' : 'text-muted hover:text-fg'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* 900～1023px 放不下編號，從 1024px 起才顯示 */}
                      <span className="file-code mr-1.5 hidden text-bronze lg:inline">{item.code}</span>
                      <span className="file-code">{item.label}</span>
                      <span
                        className={`absolute inset-x-3 -bottom-px h-px bg-mist transition-transform duration-300 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 nav:gap-2">
          <div className="hidden nav:block">
            <LangToggle />
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="tap grid h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-fg nav:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
          >
            {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label={t.header.mobileNav}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line nav:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 py-4">
              {navItems.map((item) => (
                <li key={item.to} className="border-b border-line last:border-0">
                  <NavLink
                    to={lp(item.to)}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 py-3.5 ${isActive ? 'text-fg' : 'text-muted'}`
                    }
                  >
                    <span className="file-code text-bronze">{item.code}</span>
                    <span className="file-code">{item.label}</span>
                    <span className="ml-auto text-sm">{isEn ? item.labelEn : item.labelZh}</span>
                  </NavLink>
                </li>
              ))}
              <li className="flex items-center justify-between pt-4">
                <span className="file-code text-muted">{t.header.language}</span>
                <LangToggle />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
