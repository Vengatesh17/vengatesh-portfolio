import { motion } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1];

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ children, className = '', delay = 0 }) {
  return (
    <div
      style={{
        overflow: 'hidden',
        paddingBottom: '0.08em',
        marginBottom: '-0.08em',
      }}
    >
      <motion.div
        className={className}
        initial={{ opacity: 0, y: '100%' }}
        whileInView={{ opacity: 1, y: '0%' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

export function StaggerContainer({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}
