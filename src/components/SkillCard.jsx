import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeftRight,
  BrainCircuit,
  Code2,
  Database,
  MessageSquareCode,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  database: Database,
  programming: Terminal,
  genai: Sparkles,
  uiux: Palette,
};

const LEVEL_BADGE_CLASS = {
  Fundamentals: 'skill-item__level--fundamentals',
  Familiar: 'skill-item__level--familiar',
  Learning: 'skill-item__level--learning',
  'Project Integration': 'skill-item__level--integration',
};

const EASE_OUT = [0.16, 1, 0.3, 1];

function TechLogo({ skillId }) {
  switch (skillId) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#E34F26"
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4zm12.9 5.3H9.35l.2 2.25h7.15l-.55 6.1L12 17.8l-4.15-1.15-.28-3.15h2.05l.15 1.6L12 15.7l2.23-.6.25-2.65H7.7L7.1 6.3h9.98l-.18 2z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#1572B6"
            d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4zm12.75 5.2l-.2 2.2h-6.6l.18 2h6.25l-.5 5.4L12 18.85l-3.88-1.05-.26-2.9h2.02l.14 1.45L12 16.9l1.98-.55.22-2.25H7.95L7.4 8.2h9.35z"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#FACC15" />
          <path
            fill="#111827"
            d="M10.7 16c0 1.45-.85 2.1-2.08 2.1-.94 0-1.48-.48-1.8-1.14l1.15-.7c.22.4.43.73.91.73.47 0 .76-.18.76-.9v-4.8h1.06V16zm3.82 2.1c-1.26 0-2.07-.6-2.46-1.38l1.14-.66c.3.49.7.85 1.38.85.58 0 .95-.29.95-.69 0-.48-.38-.65-1.02-.93l-.35-.15c-1.01-.43-1.68-.97-1.68-2.1 0-1.05.8-1.85 2.04-1.85.89 0 1.53.31 1.99 1.12l-1.09.7c-.24-.43-.5-.6-.9-.6-.41 0-.67.26-.67.6 0 .42.26.59.86.85l.35.15c1.19.51 1.86 1.03 1.86 2.2 0 1.26-.99 1.99-2.4 1.99z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#16A34A"
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2zm0 2.3L5.5 8.25v7.5L12 19.5l6.5-3.75v-7.5L12 4.5z"
          />
          <path
            fill="#15803D"
            d="M12 8.2c-1.9 0-3.2 1-3.2 2.5 0 1.35.95 2.1 2.75 2.45l.9.18c.85.18 1.25.44 1.25.92 0 .6-.62 1-1.58 1-.95 0-1.55-.4-1.76-1.08l-1.55.44c.38 1.33 1.62 2.12 3.3 2.12 1.95 0 3.28-1 3.28-2.55 0-1.3-.85-2.05-2.66-2.4l-.95-.2c-.88-.18-1.28-.42-1.28-.88 0-.54.55-.92 1.46-.92.84 0 1.4.34 1.62.92l1.48-.52C14.7 8.85 13.56 8.2 12 8.2z"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#111827" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontSize="8.5"
            fontWeight="700"
          >
            ex
          </text>
        </svg>
      );
    case 'rest-api':
      return <ArrowLeftRight size={18} color="#4F46E5" aria-hidden="true" />;
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#10B981"
            d="M12.3 2.5c-.2-.25-.4-.25-.6 0-.7.85-4.7 5.2-4.7 10.1 0 3.7 2.4 6.4 4.35 7.45l.25 1.45h.8l.25-1.45C14.6 19 17 16.3 17 12.6c0-4.9-4-9.25-4.7-10.1z"
          />
          <path fill="#059669" d="M12 4.1v15.9c1.9-1.05 4.2-3.6 4.2-7.3 0-4.2-3.2-7.75-4.2-8.6z" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 3C8.7 3 8.9 4.4 8.9 4.4v1.5h3.1v.5H7.6S5.5 6.2 5.5 9.4s1.8 3.1 1.8 3.1h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V4.7S15.2 3 11.9 3zm-1.6 1.1c.35 0 .62.28.62.62a.62.62 0 11-1.24 0c0-.34.28-.62.62-.62z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21c3.2 0 3-1.4 3-1.4V18.1H12v-.5h4.4s2.1.2 2.1-3-.1-3.1-1.8-3.1h-1.1v1.6s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.7S8.8 21 12.1 21zm1.6-1.1a.62.62 0 110-1.24.62.62 0 010 1.24z"
          />
        </svg>
      );
    case 'data-structures':
      return <Network size={18} color="#0EA5E9" aria-hidden="true" />;
    case 'gemini-api':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="3" y1="3" x2="21" y2="21">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiGrad)"
            d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"
          />
        </svg>
      );
    case 'prompt-engineering':
      return <MessageSquareCode size={18} color="#4F46E5" aria-hidden="true" />;
    case 'genai-concepts':
      return <BrainCircuit size={18} color="#8B5CF6" aria-hidden="true" />;
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 110-6z" />
          <path fill="#FF7262" d="M12 3h3.5a3 3 0 110 6H12V3z" />
          <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 110-6z" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 11-3.5 0z" />
        </svg>
      );
    case 'adobe-xd':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#470137" />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fill="#FF61F6"
            fontFamily="Inter, sans-serif"
            fontSize="9.5"
            fontWeight="800"
          >
            Xd
          </text>
        </svg>
      );
    default:
      return <Code2 size={18} color="#4F46E5" aria-hidden="true" />;
  }
}

export function SkillItem({ skill }) {
  const levelClass =
    LEVEL_BADGE_CLASS[skill.level] || 'skill-item__level--learning';

  return (
    <motion.li
      className="skill-item"
      whileHover={{ x: 4 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
    >
      <div className="skill-item__main">
        <motion.span
          className="skill-item__logo"
          aria-hidden="true"
          whileHover={{ scale: 1.15, rotate: 6 }}
          transition={{ type: 'spring', stiffness: 360, damping: 18 }}
        >
          <TechLogo skillId={skill.id} />
        </motion.span>
        <span className="skill-item__name">{skill.name}</span>
      </div>
      <span className={`skill-item__level ${levelClass}`}>{skill.level}</span>
    </motion.li>
  );
}

function SkillCard({ category, index }) {
  const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="skill-card-perspective"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE_OUT }}
    >
      <motion.article
        className={`card skill-card skill-card--${category.accent}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <header className="skill-card__header">
          <motion.span
            className={`skill-card__icon skill-card__icon--${category.accent}`}
            aria-hidden="true"
            whileHover={{ rotate: 8, scale: 1.08 }}
          >
            <CategoryIcon size={20} />
          </motion.span>
          <div>
            <h3 className="skill-card__title">{category.title}</h3>
            <span className="skill-card__count">
              {category.skills.length}{' '}
              {category.skills.length === 1 ? 'skill' : 'skills'}
            </span>
          </div>
        </header>

        <ul className="skill-card__list" aria-label={category.title}>
          {category.skills.map((skill) => (
            <SkillItem key={skill.id} skill={skill} />
          ))}
        </ul>
      </motion.article>
    </motion.div>
  );
}

export default SkillCard;
