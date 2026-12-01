// Editable data for the About Me and Education sections

export const ABOUT_DATA = {
  eyebrow: 'About',
  heading: 'About Me',
  paragraphs: [
    "I'm Vengatesh R, a B.Tech Artificial Intelligence and Data Science student with a strong interest in Full Stack Development and Generative AI.",
    'I enjoy developing modern web applications, exploring new technologies, solving programming problems, and building practical software solutions.',
    'My current focus is improving my programming skills, learning modern development technologies, and developing AI-powered applications.',
  ],
  interests: [
    {
      id: 'fullstack',
      title: 'Full Stack Development',
      description:
        'Building end-to-end web solutions across responsive frontends, APIs, and databases.',
      accent: 'violet',
    },
    {
      id: 'genai',
      title: 'Generative AI',
      description:
        'Exploring modern LLM capabilities, prompt workflows, and practical AI integrations.',
      accent: 'blue',
    },
    {
      id: 'webapp',
      title: 'Web Application Development',
      description:
        'Crafting clean, accessible, and interactive user interfaces with modern web standards.',
      accent: 'violet',
    },
    {
      id: 'swe',
      title: 'Software Engineering',
      description:
        'Applying structured problem-solving, clean architecture, and maintainable coding practices.',
      accent: 'blue',
    },
  ],
  careerObjective: {
    label: 'Career Objective',
    text: 'My goal is to become a skilled Full Stack Developer and AI Application Developer and contribute to innovative software projects.',
  },
};

export const EDUCATION_DATA = {
  eyebrow: 'Academic Background',
  heading: 'Education',
  subtitle:
    'Building a strong foundation in Artificial Intelligence, Data Science, and modern software development.',
  entries: [
    {
      id: 'btech-aids',
      degree: 'B.Tech – Artificial Intelligence and Data Science',
      institution: 'Vel Tech Multi Tech',
      period: '2023–2027',
      // Editable CGPA value — update anytime as semesters progress
      cgpa: '6.0',
      status: 'Pursuing',
      // Editable placeholders — replace with your actual coursework, achievements, and certifications
      coursework: [
        'Placeholder: Add relevant core coursework (e.g., Data Structures, DBMS, Machine Learning)',
      ],
      achievements: [
        'Placeholder: Add academic achievements, hackathon participations, or awards here',
      ],
      certifications: [
        'Placeholder: Add completed certifications and verified credentials here',
      ],
    },
  ],
};
