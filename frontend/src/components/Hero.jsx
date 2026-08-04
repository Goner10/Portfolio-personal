import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import portrait from '../assets/GonCiruculo.png'

const CV_URL = '/Gonzalo-Marti-CV-2026.pdf'

export default function Hero() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const containerRef = useRef(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [8, -8]), { stiffness: 80, damping: 18 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 80, damping: 18 })
  const px = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 60, damping: 20 })
  const py = useSpring(useTransform(my, [-1, 1], [-10, 10]), { stiffness: 60, damping: 20 })

  const handleMove = (e) => {
    if (reduced) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    mx.set(x * 2 - 1)
    my.set(y * 2 - 1)
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMove}
      className="perspective relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
      data-testid="hero-section"
    >
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[560px] w-[560px] rounded-full bg-sblue/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[520px] w-[520px] rounded-full bg-teal2/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,240,230,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,230,0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at 50% 60%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="container-x grid w-full grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:px-10">
        {/* LEFT — copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow flex items-center gap-3"
            data-testid="hero-eyebrow"
          >
            <span className="inline-block h-px w-8 bg-sblue/60" />
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-serif mt-8 text-[clamp(2.5rem,6.4vw,5.5rem)] text-cream"
            data-testid="hero-title"
          >
            {t('hero.title').split(' ').map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.03 }}
                className="mr-[0.25em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-8 max-w-xl text-base text-cream/70 sm:text-lg"
            data-testid="hero-subtitle"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              data-testid="hero-cta-projects"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink-950 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              {t('hero.primary')}
              <ArrowUpRight size={16} strokeWidth={1.75} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              data-testid="hero-cta-contact"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.24em] text-cream/90 transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              {t('hero.secondary')}
            </button>
            <a
              data-testid="hero-cv-btn"
              href={CV_URL}
              download
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cream/60 hover:text-cream"
            >
              <Download size={14} strokeWidth={1.5} /> {t('hero.cv')}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-14 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-cream/50"
          >
            <MapPin size={12} strokeWidth={1.5} className="text-sblue" />
            Valencia · España
            <span className="mx-3 h-px w-8 bg-cream/20" />
            <span className="text-gold">●</span>
            <span className="ml-1">{t('about.available')}</span>
          </motion.div>
        </div>

        {/* RIGHT — 3D portrait composition */}
        <div className="relative lg:col-span-5">
          <motion.div
            style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry }}
            className="relative mx-auto aspect-square w-full max-w-[440px] tilt-card"
          >
            {/* Concentric rings */}
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full border border-cream/10"
              style={{ x: px, y: py }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-6 rounded-full border border-cream/[0.06]"
              style={{ x: useTransform(px, (v) => v * 0.6), y: useTransform(py, (v) => v * 0.6) }}
            />
            <motion.div
              aria-hidden
              className="absolute inset-12 rounded-full border border-dashed border-cream/[0.08]"
              animate={reduced ? {} : { rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            />

            {/* Portrait */}
            <div className="absolute inset-8 overflow-hidden rounded-full bg-ink-800 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-cream/10">
              <img
                src={portrait}
                alt="Retrato ilustrado de Gonzalo Martí Peirats"
                className="h-full w-full object-cover"
                data-testid="hero-portrait"
              />
            </div>

            {/* Floating fragments */}
            <FloatingCard
              className="left-[-14%] top-[8%]"
              style={{ x: useTransform(px, (v) => v * -0.8), y: useTransform(py, (v) => v * -0.8) }}
              testid="hero-fragment-code"
            >
              <p className="mono text-[10px] text-sblue">const dev = {'{'}</p>
              <p className="mono ml-2 text-[10px] text-cream/80">name: <span className="text-gold">'Gonzalo'</span>,</p>
              <p className="mono ml-2 text-[10px] text-cream/80">stack: <span className="text-gold">['React']</span>,</p>
              <p className="mono text-[10px] text-sblue">{'}'}</p>
            </FloatingCard>

            <FloatingCard
              className="right-[-16%] top-[36%] w-[190px]"
              style={{ x: useTransform(px, (v) => v * 1.2), y: useTransform(py, (v) => v * 0.9) }}
              testid="hero-fragment-browser"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                <span className="h-2 w-2 rounded-full bg-green-400/70" />
                <span className="ml-2 mono text-[9px] text-cream/50">portfolio.dev</span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-3/4 rounded bg-cream/20" />
                <div className="h-1.5 w-1/2 rounded bg-cream/10" />
                <div className="h-1.5 w-2/3 rounded bg-sblue/40" />
              </div>
            </FloatingCard>

            <FloatingCard
              className="bottom-[4%] left-[-8%] w-[170px]"
              style={{ x: useTransform(px, (v) => v * -1.1), y: useTransform(py, (v) => v * 1.1) }}
              testid="hero-fragment-tag"
            >
              <p className="mono text-[10px] text-teal2">// projects/</p>
              <p className="mono text-[11px] text-cream">04 case studies</p>
              <p className="mono mt-1 text-[10px] text-cream/50">2024 → 2026</p>
            </FloatingCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      {!reduced && (
        <motion.button
          data-testid="hero-scroll-indicator"
          onClick={() => scrollTo('projects')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 1.4, duration: 0.6 }, y: { repeat: Infinity, duration: 2 } }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-cream/50 hover:text-cream"
          aria-label={t('hero.scroll')}
        >
          {t('hero.scroll')}
          <ArrowDown size={14} strokeWidth={1.5} />
        </motion.button>
      )}
    </section>
  )
}

function FloatingCard({ children, className = '', style, testid }) {
  return (
    <motion.div
      data-testid={testid}
      style={{ ...style, transform: 'translateZ(60px)' }}
      className={`absolute w-[180px] rounded-xl border border-cream/10 bg-ink-900/80 p-3 backdrop-blur-md shadow-[0_18px_50px_-15px_rgba(0,0,0,0.7)] ${className}`}
    >
      {children}
    </motion.div>
  )
}
