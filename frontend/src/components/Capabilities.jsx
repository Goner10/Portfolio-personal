import { motion } from 'framer-motion'
import { useLang } from '../i18n/LangContext'
import { capabilities } from '../data/projects'

const GROUP_KEYS = ['frontend', 'backend', 'tools', 'cms']

export default function Capabilities() {
  const { t } = useLang()
  return (
    <section id="capabilities" className="section" data-testid="capabilities-section">
      <div className="container-x">
        <div className="border-t border-cream/10 pt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-teal2/70" />
            {t('capabilities.eyebrow')}
          </p>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="display-serif max-w-2xl text-[clamp(2rem,4.6vw,4rem)] text-cream">
              {t('capabilities.title')}
            </h2>
            <p className="max-w-sm text-cream/60">{t('capabilities.subtitle')}</p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {GROUP_KEYS.map((g, idx) => (
            <motion.div
              key={g}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              data-testid={`cap-group-${g}`}
              className="group relative rounded-2xl border border-cream/10 bg-ink-900/40 p-6 transition-colors duration-300 hover:border-cream/25"
            >
              <div className="mb-6 flex items-baseline justify-between">
                <span className="mono text-[10px] uppercase tracking-[0.28em] text-cream/45">
                  0{idx + 1}
                </span>
                <span className="mono text-[10px] uppercase tracking-[0.24em] text-gold/80">
                  {capabilities[g].length}
                </span>
              </div>
              <h3 className="display-serif text-2xl text-cream">{t(`capabilities.groups.${g}`)}</h3>
              <ul className="mt-6 space-y-2">
                {capabilities[g].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-cream/75 transition-colors duration-200 hover:text-cream"
                  >
                    <span className="h-px w-3 bg-cream/25" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
