// Editable Contact & Social configuration
// Replace empty values with your real email, GitHub, LinkedIn, and form endpoint when ready.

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
  // Editable placeholders — leave empty until real details are added
  email: '',
  githubUrl: 'https://github.com/Vengatesh17',
  linkedinUrl: 'https://www.linkedin.com/in/vengatesh-r-379a9334a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  // Optional: Add your backend API route, Formspree, or EmailJS endpoint URL here
  formEndpoint: '',
};

/**
 * Editable integration point for submitting the contact form.
 * When CONTACT_INFO.formEndpoint is empty, validates cleanly without pretending a message was sent.
 */
export async function submitContactMessage(payload) {
  if (!CONTACT_INFO.formEndpoint) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      delivered: false,
      message:
        'Form inputs validated! No backend or email service is configured yet — add formEndpoint in src/data/contact.js to enable live message delivery.',
    };
  }

  const response = await fetch(CONTACT_INFO.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Unable to send message right now. Please try again later.');
  }

  return {
    delivered: true,
    message: 'Thank you! Your message has been sent successfully.',
  };
}
