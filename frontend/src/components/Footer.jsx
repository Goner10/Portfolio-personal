import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import LangToggle from './LangToggle'

export default function Footer() {
  const { t, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer data-testid="site-footer" className="relative border-t border-cream/10 bg-ink-950/70 px-6 py-14 lg:px-10">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-3 md:items-center">
          <div className="mono text-[11px] uppercase tracking-[0.24em] text-cream/60">
            © {year} · {t('footer.credit')}
          </div>
          <div className="flex items-center justify-start gap-5 md:justify-center">
            <a
              data-testid="footer-github"
              href="https://github.com/Goner10"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-cream/60 hover:text-cream"
            >
              <Github size={18} strokeWidth={1.5} />
            </a>
            <a
              data-testid="footer-linkedin"
              href="https://www.linkedin.com/in/gonzalo-marti-peirats"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-cream/60 hover:text-cream"
            >
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
            <a
              data-testid="footer-email"
              href="mailto:gmartipeirats@gmail.com"
              aria-label="Email"
              className="text-cream/60 hover:text-cream"
            >
              <Mail size={18} strokeWidth={1.5} />
            </a>
          </div>
          <div className="flex items-center justify-start gap-3 md:justify-end">
            <LangToggle compact />
            <button
              data-testid="footer-back-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-4 py-2 mono text-[10px] uppercase tracking-[0.24em] text-cream/70 hover:border-cream hover:text-cream"
              aria-label={t('footer.backTop')}
            >
              <ArrowUp size={12} strokeWidth={1.5} /> {t('footer.backTop')}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-cream/10 pt-6 text-[10px] mono uppercase tracking-[0.24em] text-cream/40 md:flex-row md:items-center">
          <span>{t('footer.builtWith')}</span>
          <span>{lang === 'es' ? 'Idioma actual' : 'Current language'} · {lang.toUpperCase()}</span>
        </div>
      </div>
    </footer>
  )
}
