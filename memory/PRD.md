# PRD · Portfolio Gonzalo Martí Peirats

## Original problem statement
Redesign the existing personal developer portfolio (repo: Goner10/Portfolio-personal, branch `redesign-emergent`). Transform it into a premium, modern, scroll-based developer portfolio with smooth animations, depth and polished project presentations. React + Vite, ES/EN, no backend, GitHub Pages compatible.

## Owner
- **Name**: Gonzalo Martí Peirats
- **Role**: Full Stack Developer (junior) — Valencia, España
- **Contact**: gmartipeirats@gmail.com · GitHub @Goner10 · LinkedIn gonzalo-marti-peirats

## Tech Stack
- React 19 + Vite 7
- Tailwind CSS 3 (custom design tokens: ink, cream, sblue, teal2, gold)
- Framer Motion 12 (scroll-linked, mouse-parallax 3D perspective, reveals)
- Lucide-React icons
- Google Fonts: Cormorant Garamond (display serif), Outfit (sans), JetBrains Mono
- No backend (contact via mailto/GitHub/LinkedIn)

## Architecture
```
/app/frontend/
├── index.html                     · meta tags, OG, fonts
├── vite.config.js                 · dev '/' base; VITE_DEPLOY_TARGET=gh-pages → '/Portfolio-personal/'
├── tailwind.config.js             · custom color tokens & fonts
├── eslint.config.js               · with eslint-plugin-react
├── public/
│   ├── Gonzalo-Marti-CV-2026.pdf  · downloadable CV
│   └── logoSolo.png               · favicon
└── src/
    ├── App.jsx                    · shell
    ├── main.jsx
    ├── index.css                  · design tokens, grain overlay, focus, scrollbar
    ├── i18n/
    │   ├── LangContext.jsx        · localStorage 'gmp.lang', sets html lang
    │   └── translations.js        · ES + EN (nav, hero, projects, about, capabilities, process, experience, contact, footer)
    ├── data/
    │   └── projects.js            · 4 case studies + capabilities groups (static, non-translated)
    ├── components/
    │   ├── Header.jsx             · sticky, glass-on-scroll, mobile menu, testids on all nav
    │   ├── LangToggle.jsx
    │   ├── Hero.jsx               · CSS-perspective 3D portrait + floating fragments (mouse parallax)
    │   ├── Projects.jsx           · 4 sticky-info + parallax mockups case studies
    │   ├── About.jsx              · desk photo + 3 paragraphs
    │   ├── Capabilities.jsx       · 4 groups (Frontend / Backend & data / Tools / CMS)
    │   ├── Process.jsx            · 5-step editorial list
    │   ├── Experience.jsx         · vertical timeline (work + education)
    │   ├── Contact.jsx            · CTA + email/github/linkedin/location rows
    │   └── Footer.jsx             · credit, socials, back-to-top, lang indicator
    └── assets/portfolio/          · real project screenshots + logos
```

## Implemented (2026-01)
- [x] Language system ES/EN with localStorage persistence + dynamic `document.documentElement.lang`
- [x] Sticky glass header with mobile menu (body scroll lock, keyboard-friendly)
- [x] Full-screen hero: circular portrait + 3D perspective floating fragments (mouse parallax + rotation), respects `prefers-reduced-motion`
- [x] 4 project case studies (SaniTattoo Supply, Seguros Redondo, La Divina Comedia, Glops i Llandes) with sticky info + parallax desktop/mobile mockups, brand-inspired background gradients, live/repo links
- [x] About section with real desk photo + editorial 2-column layout
- [x] Capabilities grouped by capability (not logo wall)
- [x] Work process 5-step editorial list
- [x] Experience & education vertical timeline
- [x] Contact section with mailto/GitHub/LinkedIn/CV
- [x] Footer with year, socials, ES/EN, back-to-top
- [x] `data-testid` on every interactive & informational element
- [x] Grain noise overlay, custom scrollbar, focus-visible outlines
- [x] Meta tags: title, description, OG, Twitter, theme-color
- [x] Responsive down to 360/390/430/768/1024/1440/1920
- [x] `yarn build` ✓ and `yarn lint` ✓ pass
- [x] Vite base auto-switches between dev `/` and gh-pages `/Portfolio-personal/`

## Verified
- Language toggle (html lang + localStorage persistence)
- Hero + all navigation testids present at desktop viewport
- All 4 projects render with live/repo testid links
- Mailto and CV download links present in Contact
- No console errors (503 is Cloudflare RUM telemetry, unrelated)

## Backlog / Future work
- Replace SaniTattoo desktop screenshot with a cleaner cropped version (current one includes the source browser tabs) — trivial once a clean asset is provided
- Consider adding Framer Motion `LayoutGroup` cross-fade when swapping language for even smoother transition
- Optional lightweight Formspree contact form if a form is ever wanted
- Optimize large PNGs (>2MB) to WebP for faster load on GitHub Pages
- Add JSON-LD `Person` structured data (safe, non-fake)
- Case-study detail routes (if desired) — HashRouter compatible
