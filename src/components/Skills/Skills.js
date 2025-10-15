import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, 
  FaJs, 
  FaReact, 
  FaHtml5, 
  FaCss3Alt, 
  FaGitAlt, 
  FaDatabase,
  FaNodeJs
} from 'react-icons/fa';
import { 
  SiCplusplus, 
  SiFirebase,
  SiSupabase,
  SiPostgresql,
  SiTailwindcss,
  SiPostman
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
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

  const skillCategories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'programming', label: 'Programming' },
    { id: 'tools', label: 'Tools' }
  ];

  const skills = [
    {
      name: 'Python',
      icon: FaPython,
      level: 60,
      category: 'programming',
      color: '#3776ab',
      description: 'Object-oriented programming, data structures, algorithms'
    },
    {
      name: 'JavaScript',
      icon: FaJs,
      level: 25,
      category: 'programming',
      color: '#f7df1e',
      description: 'ES6+, async/await, DOM manipulation, API integration'
    },
    {
      name: 'C/C++',
      icon: SiCplusplus,
      level: 85,
      category: 'programming',
      color: '#00599c',
      description: 'System programming, data structures, competitive programming'
    },
    {
      name: 'React',
      icon: FaReact,
      level: 78,
      category: 'frontend',
      color: '#61dafb',
      description: 'Hooks, Context API, component lifecycle, state management'
    },
    {
      name: 'HTML5',
      icon: FaHtml5,
      level: 90,
      category: 'frontend',
      color: '#e34f26',
      description: 'Semantic HTML, accessibility, modern HTML features'
    },
    {
      name: 'CSS3',
      icon: FaCss3Alt,
      level: 85,
      category: 'frontend',
      color: '#1572b6',
      description: 'Flexbox, Grid, animations, responsive design'
    },
    {
      name: 'Node.js',
      icon: FaNodeJs,
      level: 70,
      category: 'backend',
      color: '#339933',
      description: 'Server-side JavaScript, npm, package management'
    },
    {
      name: 'Firebase',
      icon: SiFirebase,
      level: 75,
      category: 'backend',
      color: '#FFCA28',
      description: 'Authentication, Realtime Database, Cloud Functions, Hosting'
    },
    {
      name: 'Supabase',
      icon: SiSupabase,
      level: 70,
      category: 'backend',
      color: '#3ECF8E',
      description: 'Authentication, Real-time subscriptions, Database management'
    },
    {
      name: 'PostgreSQL',
      icon: SiPostgresql,
      level: 72,
      category: 'backend',
      color: '#336791',
      description: 'Advanced SQL, Indexing, Performance optimization'
    },
    {
      name: 'Git',
      icon: FaGitAlt,
      level: 80,
      category: 'tools',
      color: '#f05032',
      description: 'Version control, branching, merging, collaboration'
    },
    {
      name: 'Tailwind CSS',
      icon: SiTailwindcss,
      level: 75,
      category: 'frontend',
      color: '#06b6d4',
      description: 'Utility-first CSS, responsive design, custom components'
    }
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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
    <section className="skills section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="skills-content"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <motion.div className="skills-header" variants={itemVariants}>
            <h2 className="section-title gradient-text">Technical Skills</h2>
            <p className="section-subtitle">
              Technologies and tools I work with
            </p>
          </motion.div>

          <motion.div className="skills-filter" variants={itemVariants}>
            {skillCategories.map((category) => (
              <motion.button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>

          <motion.div className="skills-grid" variants={containerVariants}>
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="skill-card glass-card"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: `0 20px 40px ${skill.color}20`
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="skill-icon" style={{ color: skill.color }}>
                  <skill.icon />
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-description">{skill.description}</p>
                
                <div className="skill-level">
                  <div className="level-label">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="level-bar">
                    <motion.div
                      className="level-fill"
                      style={{ backgroundColor: skill.color }}
                      initial={{ width: 0 }}
                      animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="skills-summary" variants={itemVariants}>
            <div className="summary-grid">
              <div className="summary-card glass-card">
                <h4>Frontend Development</h4>
                <p>
                  Building responsive and interactive user interfaces with modern 
                  frameworks and libraries. Focus on user experience and performance.
                </p>
              </div>
              <div className="summary-card glass-card">
                <h4>Backend Development</h4>
                <p>
                  Creating robust server-side applications, APIs, and database 
                  management systems with scalability in mind.
                </p>
              </div>
              <div className="summary-card glass-card">
                <h4>Problem Solving</h4>
                <p>
                  Strong foundation in algorithms, data structures, and 
                  computational thinking for efficient solution development.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
