import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMapPin, FiCalendar, FiBook } from 'react-icons/fi';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { icon: FiCalendar, label: 'Academic Year', value: '2nd Year' },
    { icon: FiUser, label: 'Age', value: '19 Years' },
    { icon: FiMapPin, label: 'Location', value: 'Mumbai, India' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="about section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <motion.div className="about-header" variants={itemVariants}>
            <h2 className="section-title gradient-text">About Me</h2>
            <p className="section-subtitle">
              Passionate about technology and innovation
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div className="about-text" variants={itemVariants}>
              <div className="glass-card about-card">
                <h3>Hello! I'm a Computer Engineering Student</h3>
                <p>
                  Currently pursuing my B.Tech in Computer Engineering at 
                  <strong> Fr. Conceicao Rodrigues College of Engineering (Fr. CRCE), Bandra</strong>, 
                  I'm passionate about full-stack development and emerging technologies.
                </p>
                <p>
                  As a <strong>Class of 2028</strong> student, I'm constantly learning and 
                  exploring new technologies. My journey in computer engineering has been 
                  exciting, from understanding fundamental programming concepts to building 
                  complex web applications.
                </p>
                <p>
                  I believe in the power of technology to solve real-world problems and 
                  create meaningful impact. Whether it's developing responsive web applications, 
                  working with databases, or exploring machine learning, I'm always eager to 
                  take on new challenges.
                </p>
                <div className="interests">
                  <h4>Current Interests:</h4>
                  <ul>
                    <li>Full-Stack Web Development</li>
                    <li>Machine Learning & AI</li>
                    <li>Mobile App Development</li>
                    <li>Cloud Computing</li>
                    <li>Open Source Contribution</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div className="about-stats" variants={itemVariants}>
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="stat-card glass-card"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="stat-icon">
                      <stat.icon />
                    </div>
                    <div className="stat-content">
                      <h4>{stat.value}</h4>
                      <p>{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="education-card glass-card"
                variants={itemVariants}
              >
                <h4>Education</h4>
                <div className="education-item">
                  <div className="education-header">
                    <h5>B.Tech Computer Engineering</h5>
                    <span className="education-year">2024 - 2028</span>
                  </div>
                  <p>Fr. Conceicao Rodrigues College of Engineering</p>
                  <p className="education-location">Bandra, Mumbai</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div className="achievements" variants={itemVariants}>
            <h3>Recent Achievements</h3>
            <div className="achievements-grid">
              <motion.div
                className="achievement-card glass-card"
                whileHover={{ scale: 1.02 }}
              >
                <h4>🏆 External Course</h4>
                <p>Completed Python Full Stack Web Development Course</p>
              </motion.div>
              <motion.div
                className="achievement-card glass-card"
                whileHover={{ scale: 1.02 }}
              >
                <h4>💻 Hackathon Finalist</h4>
                <p>Participated in BitNBuild International Hackathon</p>
              </motion.div>
              <motion.div
                className="achievement-card glass-card"
                whileHover={{ scale: 1.02 }}
              >
                <h4>🚀 Jr. Tech Head</h4>
                <p>Jr. Tech Head in Fr. CRCE Mozilla Campus Club</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
