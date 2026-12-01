// Editable Projects configuration
// Note: Add actual githubUrl and liveDemoUrl values when ready.
// Buttons for GitHub and Live Demo are only rendered when a valid URL is provided.

export const PROJECTS_SECTION = {
  eyebrow: 'Featured Work',
  title: 'Projects',
  subtitle:
    'Building practical full-stack web applications and exploring Generative AI solutions.',
};

export const FEATURED_PROJECT = {
  id: 'ai-finance-system',
  featured: true,
  category: 'Full Stack Development | Generative AI | FinTech',
  title:
    'AI-Based Personal Finance, Investment Assistant & Stock Market Prediction System',
  description:
    'A full-stack personal finance and investment assistant platform designed to bring together day-to-day money management, AI-assisted budgeting guidance, and experimental stock market insights in a single light, user-controlled workspace.',
  technologies: [
    'React.js',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'Google Gemini API',
  ],
  features: [
    'Income and expense tracking',
    'Transaction management',
    'Budget planning',
    'Savings goals',
    'AI-powered budget suggestions',
    'Investment assistance',
    'Stock market information and experimental predictions',
  ],
  safeguards: [
    'User-in-the-loop control: AI suggestions always require explicit user approval before applying any changes.',
    'Informational disclaimer: Experimental stock market predictions do not guarantee returns or prediction accuracy.',
  ],
  architecture: [
    {
      layer: 'Frontend',
      detail: 'React.js and JavaScript interface for budgets, transactions, and visual insights',
    },
    {
      layer: 'Backend',
      detail: 'Node.js and Express.js REST services with MongoDB and Mongoose data models',
    },
    {
      layer: 'Generative AI',
      detail: 'Google Gemini API integration generating user-approved budget and investment assistance',
    },
  ],
  visualCaption:
    'Illustrative 3D Dashboard Concept — Sample UI Visualization Only (Non-Live Financial Data)',
  // Provide actual URLs to display GitHub / Live Demo buttons
  githubUrl: '',
  liveDemoUrl: '',
};

export const ADDITIONAL_PROJECTS = [
  {
    id: 'exam-seating-system',
    featured: false,
    category: 'Editable Category',
    title: 'Exam Seating Arrangement System',
    description:
      'Editable project description: Add verified summary, problem statement, and key system workflow details in src/data/projects.js.',
    // Editable list — add verified technologies used for this project
    technologies: ['Technologies (Editable)'],
    accent: 'violet',
    icon: 'grid',
    // Provide actual URLs to display GitHub / Live Demo buttons
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'student-grievance-portal',
    featured: false,
    category: 'Editable Category',
    title: 'Student Grievance Support Portal',
    description:
      'Editable project description: Add verified summary, problem statement, and key portal workflow details in src/data/projects.js.',
    // Editable list — add verified technologies used for this project
    technologies: ['Technologies (Editable)'],
    accent: 'blue',
    icon: 'portal',
    // Provide actual URLs to display GitHub / Live Demo buttons
    githubUrl: '',
    liveDemoUrl: '',
  },
];
