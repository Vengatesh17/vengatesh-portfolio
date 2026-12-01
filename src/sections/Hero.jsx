import { lazy } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Canvas3DWrapper from '../components/Canvas3DWrapper.jsx';
import { PROFILE } from '../data/profile.js';
import './Hero.css';

const HeroScene3D = lazy(() => import('../components/three/HeroScene3D.jsx'));

const EASE_OUT = [0.16, 1, 0.3, 1];

const TECH_BADGES = [
  {
    id: 'html',
    label: 'HTML',
    className: 'hero__tech-badge--html',
    depth: 22,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#E34F26"
          d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4zm12.9 5.3H9.35l.2 2.25h7.15l-.55 6.1L12 17.8l-4.15-1.15-.28-3.15h2.05l.15 1.6L12 15.7l2.23-.6.25-2.65H7.7L7.1 6.3h9.98l-.18 2z"
        />
      </svg>
    ),
  },
  {
    id: 'css',
    label: 'CSS',
    className: 'hero__tech-badge--css',
    depth: 18,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#1572B6"
          d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4zm12.75 5.2l-.2 2.2h-6.6l.18 2h6.25l-.5 5.4L12 18.85l-3.88-1.05-.26-2.9h2.02l.14 1.45L12 16.9l1.98-.55.22-2.25H7.95L7.4 8.2h9.35z"
        />
      </svg>
    ),
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    className: 'hero__tech-badge--js',
    depth: 26,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#FACC15" />
        <path
          fill="#111827"
          d="M10.7 15.7c0 1.45-.85 2.1-2.08 2.1-.94 0-1.48-.48-1.8-1.14l1.15-.7c.22.4.43.73.91.73.47 0 .76-.18.76-.9V11h1.06v4.7zm3.82 2.1c-1.26 0-2.07-.6-2.46-1.38l1.14-.66c.3.49.7.85 1.38.85.58 0 .95-.29.95-.69 0-.48-.38-.65-1.02-.93l-.35-.15c-1.01-.43-1.68-.97-1.68-2.1 0-1.05.8-1.85 2.04-1.85.89 0 1.53.31 1.99 1.12l-1.09.7c-.24-.43-.5-.6-.9-.6-.41 0-.67.26-.67.6 0 .42.26.59.86.85l.35.15c1.19.51 1.86 1.03 1.86 2.2 0 1.26-.99 1.99-2.4 1.99z"
        />
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React',
    className: 'hero__tech-badge--react',
    depth: 24,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
        <g fill="none" stroke="#0EA5E9" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    ),
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    className: 'hero__tech-badge--mongo',
    depth: 20,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#10B981"
          d="M12.3 2.5c-.2-.25-.4-.25-.6 0-.7.85-4.7 5.2-4.7 10.1 0 3.7 2.4 6.4 4.35 7.45l.25 1.45h.8l.25-1.45C14.6 19 17 16.3 17 12.6c0-4.9-4-9.25-4.7-10.1z"
        />
        <path fill="#059669" d="M12 4.1v15.9c1.9-1.05 4.2-3.6 4.2-7.3 0-4.2-3.2-7.75-4.2-8.6z" />
      </svg>
    ),
  },
];

function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleStageMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (event, sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <span className="hero__blob hero__blob--violet" />
        <span className="hero__blob hero__blob--blue" />
      </div>

      <div className="container hero__container">
        {/* Left Column: Introduction & Actions */}
        <div className="hero__content">
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>{PROFILE.greeting}</span>
          </motion.div>

          <div className="hero__heading-mask">
            <motion.h1
              className="hero__heading"
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            >
              {PROFILE.name}
            </motion.h1>
          </div>

          <motion.p
            className="hero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
          >
            {PROFILE.description}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
          >
            <motion.a
              href="#projects"
              className="btn btn--primary hero__btn"
              onClick={(event) => scrollToSection(event, 'projects')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Explore My Projects</span>
              <svg
                className="hero__btn-icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </motion.a>

            <motion.a
              href="#contact"
              className="btn btn--outline hero__btn"
              onClick={(event) => scrollToSection(event, 'contact')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                className="hero__btn-icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
                <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
              </svg>
              <span>Contact Me</span>
            </motion.a>

            <motion.a
              href={PROFILE.resumeUrl}
              download="Vengatesh_R_Resume.pdf"
              className="btn btn--secondary hero__btn"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                className="hero__btn-icon"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
              </svg>
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          <motion.div
            className="hero__socials"
            aria-label="Social links"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT }}
          >
            <span className="hero__socials-label">Connect with me</span>
            <div className="hero__social-links">
              <motion.a
                href={PROFILE.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub profile"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href={PROFILE.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn profile"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Stage + Developer Visual */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
        >
          <div
            className="hero__visual-stage"
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            {/* Lazy-loaded 3D Geometric & Particle Canvas */}
            <Canvas3DWrapper
              className="hero__canvas-layer"
              fallback={<div className="hero__glow-ring" aria-hidden="true" />}
            >
              {({ isActive, isMobile }) => (
                <HeroScene3D isActive={isActive} isMobile={isMobile} />
              )}
            </Canvas3DWrapper>

            {/* Interactive 3D-tilting Profile Card (Editable Photo Placeholder) */}
            <motion.div
              className="hero__profile-card"
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="hero__profile-topbar" aria-hidden="true">
                <span className="hero__window-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="hero__window-tag">portfolio.jsx</span>
              </div>

              <div
                className="hero__avatar-frame"
                role="img"
                aria-label="Developer profile illustration placeholder for Vengatesh R"
              >
                <svg
                  className="hero__avatar-svg"
                  viewBox="0 0 220 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="avatarBg" x1="0" y1="0" x2="220" y2="220">
                      <stop offset="0%" stopColor="#EEF2FF" />
                      <stop offset="100%" stopColor="#EFF6FF" />
                    </linearGradient>
                    <linearGradient id="shirtGrad" x1="40" y1="145" x2="180" y2="220">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>

                  <circle cx="110" cy="110" r="102" fill="url(#avatarBg)" />
                  <circle
                    cx="110"
                    cy="110"
                    r="101"
                    stroke="#E2E8F0"
                    strokeWidth="2"
                  />

                  <path
                    d="M44 96L32 108L44 120"
                    stroke="#4F46E5"
                    strokeOpacity="0.28"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M176 96L188 108L176 120"
                    stroke="#38BDF8"
                    strokeOpacity="0.4"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M46 206C52 167 78 148 110 148C142 148 168 167 174 206"
                    fill="url(#shirtGrad)"
                  />
                  <circle
                    cx="110"
                    cy="96"
                    r="34"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M80 91C82 70 96 58 112 58C128 58 141 70 142 90C133 83 122 80 110 80C98 80 88 84 80 91Z"
                    fill="#4F46E5"
                    fillOpacity="0.16"
                  />
                  <text
                    x="110"
                    y="104"
                    textAnchor="middle"
                    fill="#4F46E5"
                    fontFamily="Inter, sans-serif"
                    fontSize="22"
                    fontWeight="800"
                    letterSpacing="-0.5"
                  >
                    VR
                  </text>
                </svg>
              </div>

              <div className="hero__profile-meta">
                <span className="hero__profile-name">{PROFILE.name}</span>
                <span className="hero__profile-role">
                  AI &amp; DS • Full Stack &amp; GenAI
                </span>
              </div>
            </motion.div>

            {/* Floating Tech Stack Icons */}
            <div className="hero__tech-cluster" aria-label="Core technologies">
              {TECH_BADGES.map((badge) => (
                <motion.div
                  key={badge.id}
                  className={`hero__tech-badge ${badge.className}`}
                  whileHover={{ scale: 1.08, y: -4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                >
                  <span className="hero__tech-icon">{badge.icon}</span>
                  <span className="hero__tech-label">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
