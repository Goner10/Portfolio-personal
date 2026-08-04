import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import { useLang } from '../i18n/LangContext'
import { projects } from '../data/projects'

export default function Projects() {
  const { t } = useLang()
  return (
    <section id="projects" className="section" data-testid="projects-section">
      <div className="container-x">
        <div className="mb-24 flex flex-col gap-6 border-t border-cream/10 pt-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-gold/70" />
              {t('projectsSection.eyebrow')}
            </p>
            <h2 className="display-serif mt-6 max-w-3xl text-[clamp(2rem,4.6vw,4rem)] text-cream">
              {t('projectsSection.title')}
            </h2>
          </div>
          <p className="mono max-w-xs text-[11px] uppercase tracking-[0.24em] text-cream/50">
            04 · 2024 — 2026
          </p>
        </div>

        <div className="space-y-40 md:space-y-48">
          {projects.map((p, i) => (
            <ProjectCase key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCase({ project, index }) {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const yImg = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [80, -80])
  const yMobile = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -140])
  const rotDesk = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [4, -4])
  const rotDesk2 = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-3, 3])

  const isReverse = index % 2 === 1
  const projT = t(`projects.${project.id}`)

  return (
    <div
      ref={ref}
      data-testid={`project-${project.id}`}
      className="relative rounded-3xl border border-cream/[0.06] p-6 sm:p-10 lg:p-14"
      style={{
        background: `radial-gradient(1200px 500px at ${isReverse ? '90%' : '10%'} 0%, ${project.accent}18, transparent 60%), ${project.bg}`,
      }}
    >
      {/* Top meta */}
      <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.28em] text-cream/50">
        <span className="text-cream" style={{ color: project.accent }} data-testid={`project-${project.id}-number`}>
          {project.number}
        </span>
        <span>{project.year}</span>
        <span className="text-cream/70">{projT.category}</span>
      </div>

      <div className={`grid gap-14 lg:grid-cols-12 lg:gap-16 ${isReverse ? 'lg:[direction:rtl]' : ''}`}>
        {/* INFO — sticky */}
        <div className={`lg:col-span-5 lg:[direction:ltr]`}>
          <div className="lg:sticky lg:top-28">
            <div className="mb-6 h-10">
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                className="h-full w-auto object-contain opacity-90"
                loading="lazy"
              />
            </div>
            <h3 className="display-serif text-[clamp(2rem,4vw,3.4rem)] leading-none text-cream">
              {project.name}
            </h3>

            <div className="mt-8 space-y-6 text-cream/75">
              <div>
                <p className="mono mb-2 text-[10px] uppercase tracking-[0.28em] text-cream/45">
                  {t('projectsSection.challenge')}
                </p>
                <p className="text-base leading-relaxed">{projT.challenge}</p>
              </div>
              <div>
                <p className="mono mb-2 text-[10px] uppercase tracking-[0.28em] text-cream/45">
                  {t('projectsSection.work')}
                </p>
                <p className="text-base leading-relaxed">{projT.work}</p>
              </div>
              <div>
                <p className="mono mb-3 text-[10px] uppercase tracking-[0.28em] text-cream/45">
                  {t('projectsSection.features')}
                </p>
                <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {projT.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-cream/80">
                      <span
                        className="mt-1.5 inline-block h-1 w-1 rounded-full"
                        style={{ backgroundColor: project.accent }}
                        aria-hidden
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono mb-3 text-[10px] uppercase tracking-[0.28em] text-cream/45">
                  {t('projectsSection.stack')}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-cream/15 bg-cream/[0.03] px-2.5 py-1 mono text-[10px] uppercase tracking-[0.18em] text-cream/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                data-testid={`project-${project.id}-live`}
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 mono text-[10px] uppercase tracking-[0.24em]"
                style={{ backgroundColor: project.accent, color: '#0A0A0C' }}
              >
                {t('projectsSection.viewLive')}
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
              <a
                data-testid={`project-${project.id}-repo`}
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-2.5 mono text-[10px] uppercase tracking-[0.24em] text-cream/80 hover:border-cream hover:text-cream"
              >
                <Github size={14} strokeWidth={1.5} />
                {t('projectsSection.viewRepo')}
              </a>
            </div>
          </div>
        </div>

        {/* MOCKUPS */}
        <div className="relative min-h-[520px] lg:col-span-7 lg:[direction:ltr]">
          <motion.div
            style={{ y: yImg, rotate: rotDesk }}
            className="relative mx-auto max-w-[640px]"
          >
            {/* Desktop frame — raw screenshot (some assets already include browser chrome) */}
            <div className="overflow-hidden rounded-xl border border-cream/10 bg-ink-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <img
                src={project.desktop[0]}
                alt={`${project.name} desktop preview`}
                className="block h-auto w-full"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex items-center justify-between mono text-[10px] uppercase tracking-[0.24em] text-cream/40">
              <span className="truncate">{new URL(project.live).host}</span>
              <span>Desktop</span>
            </div>

            {/* Second desktop offset */}
            {project.desktop[1] && (
              <motion.div
                aria-hidden
                style={{ rotate: rotDesk2 }}
                className="absolute -bottom-14 -left-8 hidden w-[62%] overflow-hidden rounded-lg border border-cream/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8)] md:block"
              >
                <img
                  src={project.desktop[1]}
                  alt=""
                  className="block h-auto w-full opacity-90"
                  loading="lazy"
                />
              </motion.div>
            )}
          </motion.div>

          {/* Mobile mockup overlapping */}
          <motion.div
            style={{ y: yMobile }}
            className="pointer-events-none absolute -bottom-10 right-2 w-[28%] max-w-[180px] sm:right-8 md:right-4 lg:right-2 xl:right-8"
          >
            <div className="relative rounded-[26px] border border-cream/15 bg-ink-950 p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
              <img
                src={project.mobile[0]}
                alt={`${project.name} mobile preview`}
                className="block h-auto w-full rounded-[20px]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        aria-hidden
        className="mt-16 h-px w-full opacity-40"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />
    </div>
  )
}
