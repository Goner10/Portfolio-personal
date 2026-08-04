import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Download, ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n/LangContext'

const EMAIL = 'gmartipeirats@gmail.com'
const GITHUB = 'https://github.com/Goner10'
const LINKEDIN = 'https://www.linkedin.com/in/gonzalo-marti-peirats'
const CV_URL = '/Gonzalo-Marti-CV-2026.pdf'

export default function Contact() {
  const { t } = useLang()
  return (
    <section id="contact" className="section" data-testid="contact-section">
      <div className="container-x">
        <div className="border-t border-cream/10 pt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-gold/70" />
            {t('contact.eyebrow')}
          </p>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
              className="display-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] text-cream"
              data-testid="contact-title"
            >
              {t('contact.title')}
            </motion.h2>
            <p className="mt-8 max-w-xl text-lg text-cream/70">{t('contact.text')}</p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                data-testid="contact-email-btn"
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 mono text-[11px] uppercase tracking-[0.24em] text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
              >
                {t('contact.writeEmail')}
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
              <a
                data-testid="contact-cv-btn"
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 mono text-[11px] uppercase tracking-[0.24em] text-cream/90 transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <Download size={14} strokeWidth={1.5} /> {t('contact.cvBtn')}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              <ContactRow
                testid="contact-row-email"
                icon={<Mail size={16} strokeWidth={1.5} className="text-sblue" />}
                label={t('contact.email')}
                value={EMAIL}
                href={`mailto:${EMAIL}`}
              />
              <ContactRow
                testid="contact-row-github"
                icon={<Github size={16} strokeWidth={1.5} className="text-cream/70" />}
                label={t('contact.github')}
                value="@Goner10"
                href={GITHUB}
              />
              <ContactRow
                testid="contact-row-linkedin"
                icon={<Linkedin size={16} strokeWidth={1.5} className="text-sblue" />}
                label={t('contact.linkedin')}
                value="gonzalo-marti-peirats"
                href={LINKEDIN}
              />
              <ContactRow
                testid="contact-row-location"
                icon={<MapPin size={16} strokeWidth={1.5} className="text-gold" />}
                label={t('contact.location')}
                value="Valencia · España / Spain"
              />
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon, label, value, href, testid }) {
  const Comp = href ? 'a' : 'div'
  const extra = href
    ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' }
    : {}
  return (
    <li>
      <Comp
        {...extra}
        data-testid={testid}
        className="group flex items-center justify-between gap-6 py-6 transition-colors duration-200 hover:bg-cream/[0.02]"
      >
        <div className="flex items-center gap-4">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/10 bg-ink-900">
            {icon}
          </span>
          <div>
            <p className="mono text-[10px] uppercase tracking-[0.28em] text-cream/45">{label}</p>
            <p className="text-cream/90">{value}</p>
          </div>
        </div>
        {href && (
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            className="text-cream/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
          />
        )}
      </Comp>
    </li>
  )
}
