// Contact & Social configuration

export const CONTACT_SECTION = {
  eyebrow: 'Get In Touch',
  title: 'Contact',
  subtitle:
    'Open to learning opportunities, internships, and collaborative software or AI projects.',
};

export const CONTACT_INFO = {
  name: 'Vengatesh R',
  role: 'Aspiring Full Stack Developer',
  education: 'B.Tech Artificial Intelligence and Data Science',
  email: 'vengateshrajendran12@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=vengateshrajendran12@gmail.com',
  githubUrl: 'https://github.com/Vengatesh17',
  linkedinUrl:
    'https://www.linkedin.com/in/vengatesh-r-379a9334a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

/**
 * Builds a Gmail Compose URL pre-populated with recipient, subject, and message body.
 */
export function buildGmailComposeUrl({ name = '', email = '', subject = '', message = '' } = {}) {
  const url = new URL(CONTACT_INFO.gmailComposeUrl);

  if (subject.trim()) {
    url.searchParams.set('su', subject.trim());
  }

  const bodyLines = [];
  if (name.trim()) bodyLines.push(`Name: ${name.trim()}`);
  if (email.trim()) bodyLines.push(`Email: ${email.trim()}`);
  if (message.trim()) {
    if (bodyLines.length > 0) bodyLines.push('');
    bodyLines.push(message.trim());
  }

  if (bodyLines.length > 0) {
    url.searchParams.set('body', bodyLines.join('\n'));
  }

  return url.toString();
}
