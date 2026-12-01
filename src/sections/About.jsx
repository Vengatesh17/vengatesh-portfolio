import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Layers, Sparkles, Target, User } from 'lucide-react';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives.jsx';
import { ABOUT_DATA } from '../data/aboutEducation.js';
import './About.css';

const INTEREST_ICONS = {
  fullstack: Layers,
  genai: Sparkles,
  webapp: Globe,
  swe: Cpu,
};

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <ScrollReveal className="section-header">
          <span className="section-eyebrow">
            <User size={14} aria-hidden="true" />
            <span>{ABOUT_DATA.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{ABOUT_DATA.heading}</h2>
          </TextReveal>
        </ScrollReveal>

        <div className="about__grid">
          {/* Left Column: Introduction & Career Objective */}
          <ScrollReveal className="about__story" delay={0.1}>
            <div className="card about__bio-card">
              <div className="about__bio-header">
                <span className="about__bio-icon" aria-hidden="true">
                  <Code2 size={20} />
                </span>
                <div>
                  <h3 className="about__bio-title">Who I Am</h3>
                  <p className="about__bio-subtitle">
                    B.Tech AI &amp; Data Science Student
                  </p>
                </div>
              </div>

              <div className="about__paragraphs">
                {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index} className="about__paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <motion.div
              className="card about__objective-card"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            >
              <div className="about__objective-icon" aria-hidden="true">
                <Target size={22} />
              </div>
              <div className="about__objective-body">
                <span className="about__objective-label">
                  {ABOUT_DATA.careerObjective.label}
                </span>
                <p className="about__objective-text">
                  {ABOUT_DATA.careerObjective.text}
                </p>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Right Column: Four Staggered Professional Interest Cards */}
          <div className="about__interests">
            <StaggerContainer className="about__interests-grid">
              {ABOUT_DATA.interests.map((interest) => {
                const IconComponent = INTEREST_ICONS[interest.id] || Layers;
                return (
                  <StaggerItem key={interest.id}>
                    <motion.article
                      className={`card about__interest-card about__interest-card--${interest.accent}`}
                      whileHover={{ y: -5 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    >
                      <div
                        className={`about__interest-icon about__interest-icon--${interest.accent}`}
                        aria-hidden="true"
                      >
                        <IconComponent size={22} />
                      </div>
                      <h3 className="about__interest-title">{interest.title}</h3>
                      <p className="about__interest-desc">{interest.description}</p>
                    </motion.article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
