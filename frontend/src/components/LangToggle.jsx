import { useLang } from '../i18n/LangContext'

export default function LangToggle({ compact = false }) {
  const { lang, setLang } = useLang()
  return (
    <div
      data-testid="lang-toggle"
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-0 rounded-full border border-cream/15 bg-ink-900/60 ${
        compact ? 'p-0.5' : 'p-1'
      }`}
    >
      {['es', 'en'].map((code) => (
        <button
          key={code}
          data-testid={`lang-${code}`}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-200 rounded-full ${
            lang === code ? 'bg-cream text-ink-950' : 'text-cream/60 hover:text-cream'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
