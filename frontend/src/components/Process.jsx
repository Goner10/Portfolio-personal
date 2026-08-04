import { motion } from 'framer-motion'
import { useLang } from '../i18n/LangContext'

export default function Process() {
  const { t } = useLang()
  const steps = t('process.steps')
  return (
    <section id="process" className="section" data-testid="process-section">
      <div className="container-x">
        <div className="border-t border-cream/10 pt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-gold/60" />
            {t('process.eyebrow')}
          </p>
          <h2 className="display-serif mt-6 max-w-3xl text-[clamp(2rem,4.6vw,4rem)] text-cream">
            {t('process.title')}
          </h2>
        </div>

        <ol className="mt-16 divide-y divide-cream/10 border-y border-cream/10">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              data-testid={`process-step-${s.n}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group grid grid-cols-12 items-baseline gap-6 py-8 transition-colors duration-300 hover:bg-cream/[0.02]"
            >
              <div className="col-span-2 mono text-[11px] uppercase tracking-[0.28em] text-gold/80 sm:col-span-1">
                {s.n}
              </div>
              <div className="col-span-10 sm:col-span-3">
                <h3 className="display-serif text-2xl text-cream sm:text-3xl">{s.title}</h3>
              </div>
              <div className="col-span-12 max-w-2xl text-cream/70 sm:col-span-8">{s.text}</div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
