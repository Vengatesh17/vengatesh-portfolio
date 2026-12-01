import { Layers } from 'lucide-react';
import { ScrollReveal, TextReveal } from '../components/MotionPrimitives.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { SKILL_CATEGORIES, SKILLS_SECTION } from '../data/skills.js';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <ScrollReveal className="section-header section-header--center">
          <span className="section-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>{SKILLS_SECTION.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{SKILLS_SECTION.title}</h2>
          </TextReveal>
          <p className="section-subtitle">{SKILLS_SECTION.subtitle}</p>
        </ScrollReveal>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
