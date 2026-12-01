import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  Calendar,
  GraduationCap,
} from 'lucide-react';
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives.jsx';
import { EDUCATION_DATA } from '../data/aboutEducation.js';
import './Education.css';

function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <ScrollReveal className="section-header section-header--center">
          <span className="section-eyebrow">
            <GraduationCap size={14} aria-hidden="true" />
            <span>{EDUCATION_DATA.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{EDUCATION_DATA.heading}</h2>
          </TextReveal>
          <p className="section-subtitle">{EDUCATION_DATA.subtitle}</p>
        </ScrollReveal>

        <div className="education__timeline">
          {EDUCATION_DATA.entries.map((item) => (
            <ScrollReveal key={item.id} className="education__item" delay={0.1}>
              <div className="education__marker" aria-hidden="true">
                <span className="education__marker-icon">
                  <GraduationCap size={22} />
                </span>
              </div>

              <motion.div
                className="card education__card"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              >
                <div className="education__header">
                  <div className="education__heading-group">
                    <div className="education__badges">
                      <span className="badge badge--violet">
                        <Calendar size={13} aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                      <span className="badge badge--blue">{item.status}</span>
                    </div>

                    <h3 className="education__degree">{item.degree}</h3>

                    <p className="education__institution">
                      <Building2 size={16} aria-hidden="true" />
                      <span>{item.institution}</span>
                    </p>
                  </div>

                  <div className="education__cgpa-box">
                    <span className="education__cgpa-label">CGPA</span>
                    <span className="education__cgpa-value">{item.cgpa}</span>
                  </div>
                </div>

                {/* Editable Placeholders: Coursework, Achievements, Certifications */}
                <StaggerContainer className="education__details-grid">
                  <StaggerItem>
                    <div className="education__detail-box education__detail-box--violet">
                      <div className="education__detail-head">
                        <BookOpen size={17} aria-hidden="true" />
                        <h4>Relevant Coursework</h4>
                      </div>
                      <ul className="education__detail-list">
                        {item.coursework.map((course, idx) => (
                          <li key={idx} className="education__placeholder-item">
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="education__detail-box education__detail-box--blue">
                      <div className="education__detail-head">
                        <Award size={17} aria-hidden="true" />
                        <h4>Academic Achievements</h4>
                      </div>
                      <ul className="education__detail-list">
                        {item.achievements.map((achievement, idx) => (
                          <li key={idx} className="education__placeholder-item">
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <div className="education__detail-box education__detail-box--violet">
                      <div className="education__detail-head">
                        <BadgeCheck size={17} aria-hidden="true" />
                        <h4>Certifications</h4>
                      </div>
                      <ul className="education__detail-list">
                        {item.certifications.map((cert, idx) => (
                          <li key={idx} className="education__placeholder-item">
                            {cert}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
