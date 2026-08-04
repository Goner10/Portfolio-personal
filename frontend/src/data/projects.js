// Project data - separated from presentation. Translated fields live in i18n; static fields here.
import sanitattooLogo from '../assets/portfolio/projects/sanitattoo/logo_nuevo.png'
import sanitattooDesktop from '../assets/portfolio/projects/sanitattoo/home-SaniTattoo.png'
import sanitattooDesktop2 from '../assets/portfolio/projects/sanitattoo/catalogo-sanitattoo.png'
import sanitattooMobile from '../assets/portfolio/projects/sanitattoo/movil-home-sanitattoo.png'
import sanitattooMobile2 from '../assets/portfolio/projects/sanitattoo/movil-sanitattoo.png'

import segurosLogo from '../assets/portfolio/projects/seguros-redondo/logo_letras_blancas.png'
import segurosDesktop from '../assets/portfolio/projects/seguros-redondo/home-seguros-redndo.png'
import segurosDesktop2 from '../assets/portfolio/projects/seguros-redondo/aseguros-reedondo.png'
import segurosMobile from '../assets/portfolio/projects/seguros-redondo/movil-seguros-redondo.png'
import segurosMobile2 from '../assets/portfolio/projects/seguros-redondo/movil-seguros-redondo-2.png'

import divinaLogo from '../assets/portfolio/projects/divina-comedia/logo_transparente - copia.png'
import divinaDesktop from '../assets/portfolio/projects/divina-comedia/divina-comedia-hero.png'
import divinaDesktop2 from '../assets/portfolio/projects/divina-comedia/carta-divina-comedia.png'
import divinaMobile from '../assets/portfolio/projects/divina-comedia/movil-divina-comedia.png'
import divinaMobile2 from '../assets/portfolio/projects/divina-comedia/movil-divina-comedia-2.png'

import glopsLogo from '../assets/portfolio/projects/glops/GLOPS1-removebg-preview.png'
import glopsDesktop from '../assets/portfolio/projects/glops/home-glops.png'
import glopsDesktop2 from '../assets/portfolio/projects/glops/carta-glops.png'
import glopsMobile from '../assets/portfolio/projects/glops/movil-glops.png'
import glopsMobile2 from '../assets/portfolio/projects/glops/movil-glops2.png'

export const projects = [
  {
    id: 'sanitattoo',
    number: '01',
    name: 'SaniTattoo Supply',
    year: '2026',
    logo: sanitattooLogo,
    desktop: [sanitattooDesktop, sanitattooDesktop2],
    mobile: [sanitattooMobile, sanitattooMobile2],
    live: 'https://www.sanitattoosupply.com/',
    repo: 'https://github.com/Goner10/SaniTattoo',
    stack: ['React', 'React Router', 'JavaScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide React', 'ESLint'],
    accent: '#E4572E',
    bg: '#141312',
  },
  {
    id: 'seguros',
    number: '02',
    name: 'Seguros Redondo',
    year: '2026',
    logo: segurosLogo,
    desktop: [segurosDesktop, segurosDesktop2],
    mobile: [segurosMobile, segurosMobile2],
    live: 'https://www.segurosredondo.es/',
    repo: 'https://github.com/Goner10/Seguros-Redondo',
    stack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'ESLint'],
    accent: '#4FA3C7',
    bg: '#0C1418',
  },
  {
    id: 'divina',
    number: '03',
    name: 'La Divina Comedia',
    year: '2025',
    logo: divinaLogo,
    desktop: [divinaDesktop, divinaDesktop2],
    mobile: [divinaMobile, divinaMobile2],
    live: 'https://www.divinacomediavalencia.com/',
    repo: 'https://github.com/Goner10/DivinaComedia',
    stack: ['HTML', 'CSS', 'JavaScript'],
    accent: '#C2A77D',
    bg: '#161210',
  },
  {
    id: 'glops',
    number: '04',
    name: 'Glops i Llandes',
    year: '2024',
    logo: glopsLogo,
    desktop: [glopsDesktop, glopsDesktop2],
    mobile: [glopsMobile, glopsMobile2],
    live: 'https://www.glopsillandes.com/',
    repo: 'https://github.com/Goner10/Glops_i_llandes',
    stack: ['HTML', 'CSS', 'JavaScript'],
    accent: '#D6BFA2',
    bg: '#111110',
  },
]

export const capabilities = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Responsive design', 'Accessibility'],
  backend: ['Node.js', 'PHP', 'Java', 'SQL', 'MySQL'],
  tools: ['Git', 'GitHub', 'Vite', 'Vercel', 'Figma', 'XAMPP', 'FileZilla'],
  cms: ['WordPress', 'PrestaShop', 'Domain and DNS management', 'Basic technical SEO'],
}
