// Editable Technical Skills configuration — organized by category

export const SKILLS_SECTION = {
  eyebrow: 'Skills & Tools',
  title: 'Technical Skills',
  subtitle:
    "Technologies and tools I'm learning and working with to build modern applications.",
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'violet',
    skills: [
      { id: 'html5', name: 'HTML5', level: 'Fundamentals' },
      { id: 'css3', name: 'CSS3', level: 'Fundamentals' },
      { id: 'javascript', name: 'JavaScript', level: 'Fundamentals' },
      { id: 'react', name: 'React.js', level: 'Familiar' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    accent: 'blue',
    skills: [
      { id: 'nodejs', name: 'Node.js', level: 'Familiar' },
      { id: 'express', name: 'Express.js', level: 'Familiar' },
      { id: 'rest-api', name: 'REST API', level: 'Learning' },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    accent: 'violet',
    skills: [
      { id: 'mongodb', name: 'MongoDB', level: 'Familiar' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    accent: 'blue',
    skills: [
      { id: 'python', name: 'Python', level: 'Learning' },
      { id: 'data-structures', name: 'Data Structures', level: 'Learning' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    accent: 'violet',
    skills: [
      {
        id: 'gemini-api',
        name: 'Google Gemini API',
        level: 'Project Integration',
      },
      { id: 'prompt-engineering', name: 'Prompt Engineering', level: 'Learning' },
      {
        id: 'genai-concepts',
        name: 'Generative AI Concepts',
        level: 'Learning',
      },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    accent: 'blue',
    skills: [
      { id: 'figma', name: 'Figma', level: 'Familiar' },
      { id: 'adobe-xd', name: 'Adobe XD', level: 'Familiar' },
    ],
  },
];
