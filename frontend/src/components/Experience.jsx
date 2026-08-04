import { motion } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useLang } from '../i18n/LangContext'

export default function Experience() {
  const { t } = useLang()
  const items = t('experience.items')
  return (
    <section id="experience" className="section" data-testid="experience-section">
      <div className="container-x">
        <div className="border-t border-cream/10 pt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-sblue/60" />
            {t('experience.eyebrow')}
          </p>
          <h2 className="display-serif mt-6 text-[clamp(2rem,4.6vw,4rem)] text-cream">
            {t('experience.title')}
          </h2>
        </div>

        <div className="mt-16 relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-cream/10 sm:left-6" aria-hidden />
          <ol className="space-y-10">
            {items.map((it, i) => (
              <motion.li
                key={i}
                data-testid={`timeline-${i}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
                className="relative pl-14 sm:pl-20"
              >
                <span
                  className="absolute left-0 top-2 grid h-9 w-9 place-items-center rounded-full border border-cream/20 bg-ink-900 sm:h-12 sm:w-12"
                  aria-hidden
                >
                  {it.type === 'work' ? (
                    <Briefcase size={14} strokeWidth={1.5} className="text-sblue" />
                  ) : (
                    <GraduationCap size={14} strokeWidth={1.5} className="text-gold" />
                  )}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <span className="mono text-[10px] uppercase tracking-[0.24em] text-cream/45">
                    {it.period}
                  </span>
                  {it.place && (
                    <span className="mono text-[10px] uppercase tracking-[0.24em] text-cream/45">
                      · {it.place}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 display-serif text-2xl text-cream sm:text-3xl">{it.role}</h3>
                <p className="mt-1 text-cream/70">{it.org}</p>
                {it.bullets && (
                  <ul className="mt-4 grid gap-1.5 text-sm text-cream/70 sm:grid-cols-2">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 inline-block h-1 w-1 rounded-full bg-sblue" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
