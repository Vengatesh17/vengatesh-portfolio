import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  Info,
  Loader2,
  Mail,
  Send,
  User,
} from 'lucide-react';
import { ScrollReveal, TextReveal } from '../components/MotionPrimitives.jsx';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons.jsx';
import {
  CONTACT_INFO,
  CONTACT_SECTION,
  submitContactMessage,
} from '../data/contact.js';
import './Contact.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

function ContactChannelItem({ icon: Icon, label, value, href, accent }) {
  const hasLink = Boolean(href && href.trim());

  const content = (
    <>
      <motion.span
        className={`contact__channel-icon contact__channel-icon--${accent}`}
        aria-hidden="true"
        whileHover={{ scale: 1.1, rotate: 6 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      >
        <Icon size={18} />
      </motion.span>
      <div className="contact__channel-meta">
        <span className="contact__channel-label">{label}</span>
        <span className="contact__channel-value">{value}</span>
      </div>
    </>
  );

  if (hasLink) {
    return (
      <motion.a
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
        className="contact__channel-card contact__channel-card--interactive"
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18 }}
      >
        {content}
      </motion.a>
    );
  }

  return <div className="contact__channel-card">{content}</div>;
}

function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedback, setFeedback] = useState('');
  const [wasDelivered, setWasDelivered] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateFields(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedback('');
      return;
    }

    setErrors({});
    setStatus('loading');
    setFeedback('');

    try {
      const result = await submitContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      setStatus('success');
      setWasDelivered(Boolean(result.delivered));
      setFeedback(result.message);
      if (result.delivered) {
        setValues(INITIAL_VALUES);
      }
    } catch (err) {
      setStatus('error');
      setWasDelivered(false);
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Something went wrong while validating your message.'
      );
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <ScrollReveal className="section-header section-header--center">
          <span className="section-eyebrow">
            <Mail size={14} aria-hidden="true" />
            <span>{CONTACT_SECTION.eyebrow}</span>
          </span>
          <TextReveal>
            <h2 className="section-title">{CONTACT_SECTION.title}</h2>
          </TextReveal>
          <p className="section-subtitle">{CONTACT_SECTION.subtitle}</p>
        </ScrollReveal>

        <div className="contact__grid">
          {/* Left Column: Profile Summary & Editable Contact Placeholders */}
          <ScrollReveal className="contact__info-col" delay={0.08}>
            <div className="card contact__profile-card">
              <div className="contact__identity">
                <span className="contact__avatar-badge" aria-hidden="true">
                  <User size={22} />
                </span>
                <div>
                  <h3 className="contact__name">{CONTACT_INFO.name}</h3>
                  <p className="contact__role">{CONTACT_INFO.role}</p>
                </div>
              </div>

              <div className="contact__education-pill">
                <GraduationCap size={17} aria-hidden="true" />
                <span>{CONTACT_INFO.education}</span>
              </div>

              <div className="contact__channels">
                <ContactChannelItem
                  icon={Mail}
                  label="Email"
                  value={
                    CONTACT_INFO.email ||
                    'Editable email placeholder (set in src/data/contact.js)'
                  }
                  href={CONTACT_INFO.email ? `mailto:${CONTACT_INFO.email}` : ''}
                  accent="violet"
                />

                <ContactChannelItem
                  icon={LinkedInIcon}
                  label="LinkedIn"
                  value={
                    CONTACT_INFO.linkedinUrl ||
                    'Editable LinkedIn placeholder (set in src/data/contact.js)'
                  }
                  href={CONTACT_INFO.linkedinUrl}
                  accent="blue"
                />

                <ContactChannelItem
                  icon={GitHubIcon}
                  label="GitHub"
                  value={
                    CONTACT_INFO.githubUrl ||
                    'Editable GitHub placeholder (set in src/data/contact.js)'
                  }
                  href={CONTACT_INFO.githubUrl}
                  accent="violet"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Validated Contact Form */}
          <ScrollReveal className="contact__form-col" delay={0.14}>
            <form
              className="card contact__form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="contact-name" className="contact__label">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={`contact__input ${
                      errors.name ? 'contact__input--error' : ''
                    }`}
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {errors.name && (
                    <span
                      id="contact-name-error"
                      className="contact__error"
                      role="alert"
                    >
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    className={`contact__input ${
                      errors.email ? 'contact__input--error' : ''
                    }`}
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    required
                  />
                  {errors.email && (
                    <span
                      id="contact-email-error"
                      className="contact__error"
                      role="alert"
                    >
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this regarding?"
                  className={`contact__input ${
                    errors.subject ? 'contact__input--error' : ''
                  }`}
                  value={values.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  required
                />
                {errors.subject && (
                  <span
                    id="contact-subject-error"
                    className="contact__error"
                    role="alert"
                  >
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  className={`contact__input contact__textarea ${
                    errors.message ? 'contact__input--error' : ''
                  }`}
                  value={values.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  required
                />
                {errors.message && (
                  <span
                    id="contact-message-error"
                    className="contact__error"
                    role="alert"
                  >
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    className={`contact__feedback ${
                      status === 'error'
                        ? 'contact__feedback--error'
                        : wasDelivered
                        ? 'contact__feedback--delivered'
                        : 'contact__feedback--info'
                    }`}
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    {status === 'error' ? (
                      <AlertCircle size={18} aria-hidden="true" />
                    ) : wasDelivered ? (
                      <CheckCircle2 size={18} aria-hidden="true" />
                    ) : (
                      <Info size={18} aria-hidden="true" />
                    )}
                    <span>{feedback}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="contact__submit-row">
                <motion.button
                  type="submit"
                  className="btn btn--primary btn--lg contact__submit-btn"
                  disabled={status === 'loading'}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2
                        size={17}
                        className="contact__spinner"
                        aria-hidden="true"
                      />
                      <span>Validating...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
