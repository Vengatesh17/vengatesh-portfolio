import { lazy, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  ChevronDown,
  FolderKanban,
  Layers,
  PieChart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Canvas3DWrapper from '../components/Canvas3DWrapper.jsx';
import { ScrollReveal, TextReveal } from '../components/MotionPrimitives.jsx';
import ProjectCard, {
  AnimatedTechTags,
  ProjectActionButtons,
} from '../components/ProjectCard.jsx';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECT,
  PROJECTS_SECTION,
} from '../data/projects.js';
import './Projects.css';

const FinanceProjectScene = lazy(() =>
  import('../components/three/FinanceProjectScene.jsx')
);

const EASE_OUT = [0.16, 1, 0.3, 1];

function StaticFinanceFallback() {
  return (
    <div className="projects__static-visual" aria-hidden="true">
      <div className="projects__static-bars">
        <span className="projects__static-bar projects__static-bar--1" />
        <span className="projects__static-bar projects__static-bar--2" />
        <span className="projects__static-bar projects__static-bar--3" />
        <span className="projects__static-bar projects__static-bar--4" />
        <span className="projects__static-bar projects__static-bar--5" />
      </div>
    </div>
  );
}

function Projects() {
  const [showArchitecture, setShowArchitecture] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);

  const handleFeaturedMouseMove = (event) => {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFeaturedMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <ScrollReveal className="section-header section-header--center">
          <span className="section-eyebrow">
            <FolderKanban size={14} aria-hidden="true" />
            <span>{PROJECTS_SECTION.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{PROJECTS_SECTION.title}</h2>
          </TextReveal>
          <p className="section-subtitle">{PROJECTS_SECTION.subtitle}</p>
        </ScrollReveal>

        {/* Main Featured Project Card */}
        <ScrollReveal delay={0.08} className="projects__featured-perspective">
          <motion.article
            className="card projects__showcase-card"
            style={
              prefersReducedMotion
                ? undefined
                : { rotateX, rotateY, transformStyle: 'preserve-3d' }
            }
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onMouseMove={handleFeaturedMouseMove}
            onMouseLeave={handleFeaturedMouseLeave}
          >
            {/* Left Side: Featured Project Info */}
            <div className="projects__info">
              <div className="projects__badge-row">
                <span className="badge badge--violet">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Featured Project</span>
                </span>
                <span className="badge badge--blue">
                  {FEATURED_PROJECT.category}
                </span>
              </div>

              <h3 className="projects__title">{FEATURED_PROJECT.title}</h3>
              <p className="projects__summary">{FEATURED_PROJECT.description}</p>

              <div className="projects__features-block">
                <span className="projects__block-label">Key Capabilities</span>
                <ul className="projects__features-grid">
                  {FEATURED_PROJECT.features.map((feature) => (
                    <li key={feature} className="projects__feature-item">
                      <CheckCircle2
                        size={15}
                        className="projects__feature-icon"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="projects__safeguards">
                <div className="projects__safeguards-head">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>Responsible AI &amp; Accuracy Safeguards</span>
                </div>
                <ul className="projects__safeguards-list">
                  {FEATURED_PROJECT.safeguards.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <AnimatedTechTags
                technologies={FEATURED_PROJECT.technologies}
                variant="blue"
              />

              <ProjectActionButtons
                githubUrl={FEATURED_PROJECT.githubUrl}
                liveDemoUrl={FEATURED_PROJECT.liveDemoUrl}
              >
                <motion.button
                  type="button"
                  className="btn btn--primary project-btn"
                  aria-expanded={showArchitecture}
                  onClick={() => setShowArchitecture((prev) => !prev)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Layers size={16} aria-hidden="true" />
                  <span>
                    {showArchitecture
                      ? 'Hide System Architecture'
                      : 'View System Architecture'}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`projects__chevron ${
                      showArchitecture ? 'projects__chevron--open' : ''
                    }`}
                    aria-hidden="true"
                  />
                </motion.button>
              </ProjectActionButtons>

              <AnimatePresence>
                {showArchitecture && (
                  <motion.div
                    className="projects__architecture"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  >
                    <div className="projects__architecture-inner">
                      {FEATURED_PROJECT.architecture.map((step) => (
                        <div key={step.layer} className="projects__arch-step">
                          <span className="projects__arch-layer">{step.layer}</span>
                          <p className="projects__arch-detail">{step.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Side: 3D-Inspired Finance Dashboard Visual */}
            <div className="projects__visual-panel">
              <div className="projects__stage">
                <Canvas3DWrapper
                  className="projects__canvas-wrap"
                  fallback={<StaticFinanceFallback />}
                >
                  {({ isActive, isMobile }) => (
                    <FinanceProjectScene isActive={isActive} isMobile={isMobile} />
                  )}
                </Canvas3DWrapper>

                <motion.div
                  className="projects__glass-card projects__glass-card--top"
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <span className="projects__glass-icon" aria-hidden="true">
                    <Bot size={16} />
                  </span>
                  <div>
                    <span className="projects__glass-label">AI Budget Guide</span>
                    <span className="projects__glass-sub">
                      User Approval Required
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  className="projects__glass-card projects__glass-card--mid"
                  animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.6,
                  }}
                >
                  <span
                    className="projects__glass-icon projects__glass-icon--blue"
                    aria-hidden="true"
                  >
                    <PieChart size={16} />
                  </span>
                  <div>
                    <span className="projects__glass-label">Savings Goals</span>
                    <span className="projects__glass-sub">Illustrative Chart</span>
                  </div>
                </motion.div>

                <motion.div
                  className="projects__glass-card projects__glass-card--bottom"
                  animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.1,
                  }}
                >
                  <div className="projects__mini-chart" aria-hidden="true">
                    <svg viewBox="0 0 110 34" fill="none">
                      <defs>
                        <linearGradient id="sparkGrad" x1="0" y1="0" x2="110" y2="0">
                          <stop offset="0%" stopColor="#4F46E5" />
                          <stop offset="100%" stopColor="#38BDF8" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M3 28 L24 21 L44 25 L66 13 L86 16 L107 5"
                        stroke="url(#sparkGrad)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="projects__mini-meta">
                    <span className="projects__glass-label">
                      Experimental Trends
                    </span>
                    <span className="projects__glass-sub">
                      Illustrative Concept Only
                    </span>
                  </div>
                </motion.div>
              </div>

              <p className="projects__visual-caption">
                {FEATURED_PROJECT.visualCaption}
              </p>
            </div>
          </motion.article>
        </ScrollReveal>

        {/* Additional Projects Grid */}
        <div className="projects__additional-grid">
          {ADDITIONAL_PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
