import { motion } from 'framer-motion'
import { MapPin, Sparkles } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import desk from '../assets/portfolio/personal/goni curr_LE_auto_x2.jpg'

export default function About() {
  const { t } = useLang()
  return (
    <section id="about" className="section" data-testid="about-section">
      <div className="container-x">
        <div className="border-t border-cream/10 pt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-sblue/60" />
            {t('about.eyebrow')}
          </p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="display-serif text-[clamp(2rem,4.6vw,4rem)] text-cream">{t('about.title')}</h2>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-cream/75">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
              >
                {t('about.p1')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {t('about.p2')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {t('about.p3')}
              </motion.p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 mono text-[11px] uppercase tracking-[0.24em] text-cream/60">
              <span className="inline-flex items-center gap-2">
                <MapPin size={13} strokeWidth={1.5} className="text-sblue" /> {t('about.location')}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles size={13} strokeWidth={1.5} className="text-gold" /> {t('about.available')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-cream/10 bg-ink-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                <img
                  src={desk}
                  alt="Gonzalo Martí trabajando en su escritorio"
                  className="block h-full w-full object-cover"
                  loading="lazy"
                  data-testid="about-desk-photo"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
              </div>
              <div className="mt-4 flex items-center justify-between mono text-[10px] uppercase tracking-[0.24em] text-cream/45">
                <span>Workspace · Valencia</span>
                <span>2026</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
