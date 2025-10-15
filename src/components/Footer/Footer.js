import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiGithub, 
  FiLinkedin, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiHeart,
  FiArrowUp
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: FiGithub,
      label: 'GitHub',
      url: 'https://github.com/Anaay2306',
      color: '#333'
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/anaayv',
      color: '#0077b5'
    },
    {
      icon: FiMail,
      label: 'Email',
      url: 'mailto:anaay10766@gmail.com',
      color: '#ea4335'
    }
  ];

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-section brand-section">
              <motion.div
                className="footer-logo"
                whileHover={{ scale: 1.05 }}
              >
                <span className="logo-text gradient-text">Portfolio</span>
              </motion.div>
              <p className="footer-description">
                Computer Engineering Student passionate about creating innovative 
                solutions and building the future of technology.
              </p>
              <div className="footer-contact-info">
                <div className="contact-item">
                  <FiMapPin className="contact-icon" />
                  <span>Mumbai, Maharashtra, India</span>
                </div>
                <div className="contact-item">
                  <FiMail className="contact-icon" />
                  <span>anaay10766@gmail.com</span>
                </div>
                <div className="contact-item">
                  <FiPhone className="contact-icon" />
                  <span>+91 8356830094</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={() => scrollToSection(link.href)}
                      className="footer-link"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {link.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education & Status */}
            <div className="footer-section">
              <h4>Academic Info</h4>
              <div className="academic-info">
                <div className="info-item">
                  <strong>Institution:</strong>
                  <span>Fr. CRCE, Bandra</span>
                </div>
                <div className="info-item">
                  <strong>Degree:</strong>
                  <span>B.Tech Computer Engineering</span>
                </div>
                <div className="info-item">
                  <strong>Class of:</strong>
                  <span>2028</span>
                </div>
                <div className="info-item">
                  <strong>Current Year:</strong>
                  <span>2nd Year</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="footer-section">
              <h4>Connect With Me</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    style={{ '--hover-color': social.color }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon />
                    <span>{social.label}</span>
                  </motion.a>
                ))}
              </div>
              
              <div className="availability-status">
                <div className="status-indicator">
                  <div className="status-dot"></div>
                  <span>Available for opportunities</span>
                </div>
                <p>Open to internships, projects, and collaborations</p>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <div className="copyright">
                <p>
                  © {currentYear} Made with{' '}
                  <motion.span
                    className="heart-icon"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <FiHeart />
                  </motion.span>{' '}
                  by Anaay Vakharkar
                </p>
                <p className="sub-copyright">
                  Built with React, Framer Motion & modern web technologies
                </p>
              </div>

              <motion.button
                className="scroll-to-top"
                onClick={scrollToTop}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <FiArrowUp />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
