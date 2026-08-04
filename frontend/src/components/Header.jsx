import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import LangToggle from './LangToggle'

const NAV_KEYS = ['home', 'projects', 'about', 'experience', 'contact']
const SECTION_IDS = {
  home: 'home',
  projects: 'projects',
  about: 'about',
  experience: 'experience',
  contact: 'contact',
}

export default function Header() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const goTo = (key) => {
    setOpen(false)
    const id = SECTION_IDS[key]
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        data-testid="site-header"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background,backdrop-filter,border-color,padding] duration-300 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between px-6 lg:px-10">
          <button
            data-testid="header-logo"
            onClick={() => goTo('home')}
            className="group flex items-center gap-3"
            aria-label="Gonzalo Martí Peirats"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 bg-ink-800 font-display text-lg text-cream transition-colors duration-300 group-hover:border-gold/60 group-hover:text-gold">
              G
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.28em] text-cream/60 sm:block">
              Gonzalo Martí
            </span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_KEYS.map((k) => (
              <button
                key={k}
                data-testid={`nav-${k}`}
                onClick={() => goTo(k)}
                className="link-underline font-mono text-[11px] uppercase tracking-[0.24em] text-cream/70 hover:text-cream"
              >
                {t(`nav.${k}`)}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LangToggle />
            <button
              data-testid="header-contact-cta"
              onClick={() => goTo('contact')}
              className="hidden items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cream transition-colors duration-200 hover:border-gold/60 hover:text-gold sm:inline-flex"
            >
              {t('nav.contactCta')} <ArrowUpRight size={14} strokeWidth={1.5} />
            </button>
            <button
              data-testid="mobile-menu-open"
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream md:hidden"
              aria-label={t('nav.menu')}
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-xl"
          >
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-cream/60">
                  Gonzalo Martí
                </span>
                <button
                  data-testid="mobile-menu-close"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15"
                  aria-label={t('nav.close')}
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>
              <nav aria-label="Mobile" className="mt-16 flex flex-col gap-6">
                {NAV_KEYS.map((k, i) => (
                  <motion.button
                    key={k}
                    data-testid={`mobile-nav-${k}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.4 }}
                    onClick={() => goTo(k)}
                    className="text-left font-display text-5xl leading-none text-cream/90 hover:text-gold"
                  >
                    {t(`nav.${k}`)}
                  </motion.button>
                ))}
              </nav>
              <div className="mt-auto flex items-center justify-between border-t border-cream/10 pt-6">
                <LangToggle />
                <button
                  data-testid="mobile-contact-cta"
                  onClick={() => goTo('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-gold"
                >
                  {t('nav.contactCta')} <ArrowUpRight size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
