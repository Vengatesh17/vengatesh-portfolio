import { motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  Code2,
  FileEdit,
  Palette,
  Sparkles,
} from 'lucide-react';
import { ScrollReveal, TextReveal } from '../components/MotionPrimitives.jsx';
import { EXPERIENCE_SECTION, INTERNSHIPS } from '../data/experience.js';
import './Experience.css';

const ROLE_ICONS = {
  design: Palette,
  development: Code2,
};

const EASE_OUT = [0.16, 1, 0.3, 1];

function ExperienceCard({ internship, index }) {
  const RoleIcon = ROLE_ICONS[internship.icon] || Briefcase;
  const isViolet = internship.accent === 'violet';

  return (
    <motion.article
      className="experience__item"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.14, ease: EASE_OUT }}
    >
      <div className="experience__marker" aria-hidden="true">
        <motion.span
          className={`experience__marker-icon experience__marker-icon--${internship.accent}`}
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: index * 0.14 + 0.1, ease: EASE_OUT }}
        >
          <RoleIcon size={20} />
        </motion.span>
      </div>

      <motion.div
        className={`card experience__card experience__card--${internship.accent}`}
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <header className="experience__card-header">
          <div className="experience__title-group">
            <span
              className={`badge ${isViolet ? 'badge--violet' : 'badge--blue'}`}
            >
              <Calendar size={13} aria-hidden="true" />
              <span>{internship.period}</span>
            </span>

            <h3 className="experience__role">{internship.role}</h3>

            <p className="experience__company">
              <Building2 size={16} aria-hidden="true" />
              <span>{internship.company}</span>
            </p>
          </div>

          <span
            className={`experience__role-pill experience__role-pill--${internship.accent}`}
            aria-hidden="true"
          >
            <RoleIcon size={22} />
          </span>
        </header>

        <div className="experience__focus-box">
          <span className="experience__focus-label">
            <Sparkles size={14} aria-hidden="true" />
            <span>Primary Focus</span>
          </span>
          <p className="experience__focus-text">{internship.focus}</p>
        </div>

        <div className="experience__tags" aria-label="Focus areas">
          {internship.tags.map((tag) => (
            <span
              key={tag}
              className={`badge ${isViolet ? 'badge--violet' : 'badge--blue'}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {internship.editableNotes && internship.editableNotes.length > 0 && (
          <div className="experience__notes">
            <span className="experience__notes-label">
              <FileEdit size={14} aria-hidden="true" />
              <span>Key Takeaways (Editable)</span>
            </span>
            <ul className="experience__notes-list">
              {internship.editableNotes.map((note, idx) => (
                <li key={idx} className="experience__note-item">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    </motion.article>
  );
}

function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <ScrollReveal className="section-header section-header--center">
          <span className="section-eyebrow">
            <Briefcase size={14} aria-hidden="true" />
            <span>{EXPERIENCE_SECTION.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{EXPERIENCE_SECTION.title}</h2>
          </TextReveal>
          <p className="section-subtitle">{EXPERIENCE_SECTION.subtitle}</p>
        </ScrollReveal>

        <div className="experience__timeline">
          <motion.div
            className="experience__line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
          />

          <div className="experience__list">
            {INTERNSHIPS.map((internship, index) => (
              <ExperienceCard
                key={internship.id}
                internship={internship}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
