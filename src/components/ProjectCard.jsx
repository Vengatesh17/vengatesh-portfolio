import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ExternalLink,
  FolderGit2,
  LayoutGrid,
  MessageSquareHeart,
  Sparkles,
} from 'lucide-react';

const PROJECT_ICONS = {
  grid: LayoutGrid,
  portal: MessageSquareHeart,
};

const EASE_OUT = [0.16, 1, 0.3, 1];

export function AnimatedTechTags({ technologies, variant = 'blue' }) {
  return (
    <div className="project-tags" aria-label="Technologies">
      {technologies.map((tech, idx) => (
        <motion.span
          key={`${tech}-${idx}`}
          className={`badge ${
            variant === 'violet' ? 'badge--violet' : 'badge--blue'
          } project-tag`}
          whileHover={{ y: -2, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
        >
          {tech}
        </motion.span>
      ))}
    </div>
  );
}

export function ProjectActionButtons({ githubUrl, liveDemoUrl, children }) {
  const hasGithub = Boolean(githubUrl && githubUrl.trim());
  const hasLiveDemo = Boolean(liveDemoUrl && liveDemoUrl.trim());

  if (!hasGithub && !hasLiveDemo && !children) {
    return (
      <span className="project-card__links-note">
        Repository &amp; demo links can be added in <code>src/data/projects.js</code>
      </span>
    );
  }

  return (
    <div className="project-actions">
      {children}

      {hasGithub && (
        <motion.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline project-btn"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <FolderGit2 size={16} aria-hidden="true" />
          <span>GitHub</span>
        </motion.a>
      )}

      {hasLiveDemo && (
        <motion.a
          href={liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary project-btn"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Live Demo</span>
          <ExternalLink size={15} aria-hidden="true" />
        </motion.a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const IconComponent = PROJECT_ICONS[project.icon] || Sparkles;
  const prefersReducedMotion = Boolean(useReducedMotion());
  const accent = project.accent || 'violet';

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-5.5, 5.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5.5, -5.5]);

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
      className="project-card-perspective"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: EASE_OUT }}
    >
      <motion.article
        className={`card project-card project-card--${accent}`}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="project-card__top">
          <span
            className={`project-card__icon project-card__icon--${accent}`}
            aria-hidden="true"
          >
            <IconComponent size={22} />
          </span>
          <span
            className={`badge ${
              accent === 'violet' ? 'badge--violet' : 'badge--blue'
            }`}
          >
            {project.category}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__footer">
          <AnimatedTechTags
            technologies={project.technologies}
            variant={accent}
          />

          <ProjectActionButtons
            githubUrl={project.githubUrl}
            liveDemoUrl={project.liveDemoUrl}
          />
        </div>
      </motion.article>
    </motion.div>
  );
}

export default ProjectCard;
