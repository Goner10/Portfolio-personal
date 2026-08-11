import { motion as Motion, useReducedMotion } from "framer-motion";
import portrait from "../assets/GonCiruculo.png";

const easeOut = [0.16, 1, 0.3, 1];

export default function Home({ goToSection }) {
  const reduceMotion = useReducedMotion();

  const initial = (values) => (reduceMotion ? false : values);
  const transition = (delay, duration = 0.32) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: easeOut };

  const navigateTo = (event, sectionId) => {
    event.preventDefault();
    goToSection(sectionId);
  };

  return (
    <section id="home" className="editorial-hero" aria-labelledby="hero-title">
      <div className="editorial-hero__layout">
        <h1 id="hero-title" className="editorial-hero__title">
          <span className="editorial-hero__title-mask">
            <Motion.span
              className="editorial-hero__title-line"
              initial={initial({ y: "115%" })}
              animate={{ y: 0 }}
              transition={transition(0.18, 0.5)}
            >
              FULL STACK
            </Motion.span>
          </span>
          <span className="editorial-hero__title-mask">
            <Motion.span
              className="editorial-hero__title-line editorial-hero__title-line--wide"
              initial={initial({ y: "115%" })}
              animate={{ y: 0 }}
              transition={transition(0.28, 0.5)}
            >
              DEVELOPER
            </Motion.span>
          </span>
        </h1>

        <Motion.div
          className="editorial-hero__portrait-stage"
          initial={initial({ opacity: 0, scale: 0.7 })}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition(0, 0.52)}
        >
          <Motion.img
            className="editorial-hero__portrait"
            src={portrait}
            alt="Retrato ilustrado de Gonzalo Martí Peirats"
            width="1024"
            height="1536"
            decoding="async"
            fetchPriority="high"
            initial={initial({ opacity: 0, y: 84, scale: 0.94 })}
            animate={
              reduceMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : {
                    opacity: [0, 1, 1],
                    y: [84, -10, 0],
                    scale: [0.94, 1.025, 1],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    delay: 0.08,
                    duration: 0.58,
                    ease: easeOut,
                    times: [0, 0.76, 1],
                  }
            }
          />
        </Motion.div>

        <Motion.div
          className="editorial-hero__intro"
          initial={initial({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.42, 0.28)}
        >
          <p className="editorial-hero__eyebrow">Gonzalo Martí Peirats</p>
          <p className="editorial-hero__location">Valencia, Spain</p>
          <p className="editorial-hero__description">
            Web developer focused on building responsive, fast and accessible
            interfaces for real-world projects.
          </p>

          <div className="editorial-hero__actions" aria-label="Hero actions">
            <a
              className="editorial-hero__button editorial-hero__button--primary"
              href="#projects"
              onClick={(event) => navigateTo(event, "projects")}
            >
              View projects
            </a>
            <a
              className="editorial-hero__button editorial-hero__button--secondary"
              href="#contact"
              onClick={(event) => navigateTo(event, "contact")}
            >
              Contact
            </a>
          </div>
        </Motion.div>

        <Motion.div
          className="editorial-hero__meta"
          initial={initial({ opacity: 0, y: 10 })}
          animate={{ opacity: 1, y: 0 }}
          transition={transition(0.55, 0.25)}
        >
          <nav className="editorial-hero__social" aria-label="Social links">
            <a href="https://github.com/Goner10" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/gonzalo-marti-peirats"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:gmartipeirats@gmail.com">Email</a>
          </nav>
          <p>Valencia, Spain</p>
        </Motion.div>
      </div>
    </section>
  );
}
