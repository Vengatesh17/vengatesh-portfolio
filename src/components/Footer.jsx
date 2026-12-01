import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons.jsx';
import { CONTACT_INFO } from '../data/contact.js';
import { NAV_LINKS, PROFILE } from '../data/profile.js';
import './Footer.css';

function FooterSocialSlot({ icon: Icon, label, href }) {
  const hasLink = Boolean(href && href.trim());

  if (hasLink) {
    return (
      <motion.a
        href={href}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
        className="footer__social-chip footer__social-chip--link"
        aria-label={label}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        <Icon size={16} aria-hidden="true" />
        <span>{label}</span>
      </motion.a>
    );
  }

  return (
    <span
      className="footer__social-chip"
      title={`Set ${label} in src/data/contact.js`}
    >
      <Icon size={16} aria-hidden="true" />
      <span>{label} (Editable)</span>
    </span>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (event, id) => {
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a
              href="#home"
              className="footer__brand"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              <span className="footer__logo" aria-hidden="true">
                {PROFILE.initials}
              </span>
              <div>
                <span className="footer__name">{CONTACT_INFO.name}</span>
                <span className="footer__role">{CONTACT_INFO.role}</span>
              </div>
            </a>
            <p className="footer__education">{CONTACT_INFO.education}</p>
          </div>

          <nav className="footer__nav" aria-label="Footer quick navigation">
            <span className="footer__col-title">Quick Links</span>
            <ul className="footer__nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer__nav-link"
                    onClick={(event) => handleNavClick(event, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__connect-col">
            <span className="footer__col-title">Connect</span>
            <div className="footer__socials">
              <FooterSocialSlot
                icon={GitHubIcon}
                label="GitHub"
                href={CONTACT_INFO.githubUrl}
              />
              <FooterSocialSlot
                icon={LinkedInIcon}
                label="LinkedIn"
                href={CONTACT_INFO.linkedinUrl}
              />
              <FooterSocialSlot
                icon={Mail}
                label="Email"
                href={CONTACT_INFO.email ? `mailto:${CONTACT_INFO.email}` : ''}
              />
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {CONTACT_INFO.name}. All rights reserved.
          </p>

          <motion.button
            type="button"
            className="btn btn--outline btn--sm footer__top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Back to Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
