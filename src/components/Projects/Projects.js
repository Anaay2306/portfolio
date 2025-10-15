import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiSearch, FiCalendar, FiCode } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState('1st Year');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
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

  const projects = [
    {
      id: 1,
      title: "My Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Framer Motion featuring glassmorphism design and smooth animations.",
      year: "1st Year",
      category: "Web Development",
      technologies: ["React", "CSS3", "Framer Motion", "JavaScript"],
      image: "/images/portfolio.png",
      github: "https://github.com/Anaay2306/portfolio",
      demo: "https://Anaay2306.github.io/portfolio",
      status: "Completed",
      highlights: [
        "Responsive design with mobile-first approach",
        "Dark/Light theme toggle with localStorage",
        "Smooth scroll animations and micro-interactions",
        "Modern glassmorphism UI design"
      ]
    },

    {
      id: 3,
      title: "Rural Telemedicine Platform — Nabha, India",
      description: "Developer | Team Project - A telemedicine platform connecting rural communities with healthcare professionals.",
      year: "2nd Year",
      category: "Web Development",
      technologies: ["React", "Firebase", "Supabase", "WebRTC"],
      image: "/images/telemedicine.jpg",
      github: "https://github.com/Anaay2306/rural-telemedicine",
      demo: "https://rural-telemedicine-demo.com",
      status: "Completed",
      highlights: [
        "Real-time video consultations between patients and doctors",
        "Secure patient records management system",
        "Multi-language support for regional accessibility",
        "Offline-first approach for areas with limited connectivity"
      ]
    },
    {
      id: 4,
      title: "Mozilla Campus Club Website — Fr. CRCE, Bandra",
      description: "Lead Developer | Mozilla Campus Club - The official website for Fr. CRCE's Mozilla Campus Club.",
      year: "2nd Year",
      category: "Web Development",
      technologies: ["React", "PostgreSQL", "Tailwind CSS", "Firebase"],
      image: "/images/mozilla-club.jpg",
      github: "https://github.com/Anaay2306/mozilla-campus-club",
      demo: "https://mozilla-crce.com",
      status: "Completed",
      highlights: [
        "Responsive and dynamic web components for club activities",
        "Integration with Mozilla's open-source principles",
        "Event showcase and member contribution features",
        "Modern and maintainable codebase"
      ]
    },
    {
      id: 5,
      title: "SyncSphere — Event Management Application",
      description: "Full-Stack Developer | Personal Project - Comprehensive event management platform for organizers and attendees.",
      year: "2nd Year",
      category: "Full Stack",
      technologies: ["React", "Supabase", "PostgreSQL", "Node.js"],
      image: "/images/syncsphere.jpg",
      github: "https://github.com/Anaay2306/syncsphere",
      demo: "https://syncsphere-demo.com",
      status: "In Progress",
      highlights: [
        "Role-based authentication for different stakeholders",
        "Event registration and scheduling system",
        "Centralized communication platform",
        "Scalable and secure architecture"
      ]
    },
    {
      id: 6,
      title: "Upcoming Project 1",
      description: "Exciting new project in development. Stay tuned for updates!",
      year: "3rd Year",
      category: "Web Development",
      technologies: ["To be decided"],
      image: "/images/upcoming.jpg",
      github: "#",
      demo: "#",
      status: "Planned",
      highlights: [
        "Project planning in progress",
        "Technology stack being finalized",
        "Requirements gathering phase",
        "Development starting soon"
      ]
    },
    {
      id: 7,
      title: "Upcoming Project 2",
      description: "Future project in the pipeline. Details coming soon!",
      year: "Final Year",
      category: "Full Stack",
      technologies: ["To be decided"],
      image: "/images/upcoming.jpg",
      github: "#",
      demo: "#",
      status: "Planned",
      highlights: [
        "Natural language understanding",
        "Context-aware conversations",
        "Integration with multiple platforms",
        "Machine learning-based responses"
      ]
    }
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', 'Final Year'];

  const filteredProjects = projects.filter(project => {
    const matchesYear = project.year === selectedYear;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         project.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesYear && matchesSearch;
  });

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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return '#10b981';
      case 'In Progress': return '#f59e0b';
      case 'Planned': return '#6366f1';
      default: return '#6b7280';
    }
  };

  return (
    <section className="projects section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="projects-content"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          <motion.div className="projects-header" variants={itemVariants}>
            <h2 className="section-title gradient-text">My Projects</h2>
            <p className="section-subtitle">
              A showcase of my academic and personal development journey
            </p>
          </motion.div>

          <motion.div className="projects-controls" variants={itemVariants}>
            <div className="search-container">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search projects or technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="year-filter">
              {years.map((year) => (
                <motion.button
                  key={year}
                  className={`year-btn ${selectedYear === year ? 'active' : ''}`}
                  onClick={() => setSelectedYear(year)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {year}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div className="projects-grid" variants={containerVariants}>
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="project-card glass-card"
                  variants={itemVariants}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} className="project-img" />
                    <div className="project-status" style={{ backgroundColor: getStatusColor(project.status) }}>
                      {project.status}
                    </div>
                  </div>

                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-year">
                        <FiCalendar /> {project.year}
                      </span>
                      <span className="project-category">{project.category}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="tech-tag more">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="project-links">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiGithub />
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FiExternalLink />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="no-projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p>No projects found matching your criteria.</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal glass-card"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
              
              <div className="modal-content">
                <h3>{selectedProject.title}</h3>
                <p className="modal-description">{selectedProject.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <strong>Year:</strong> {selectedProject.year}
                  </div>
                  <div className="detail-item">
                    <strong>Category:</strong> {selectedProject.category}
                  </div>
                  <div className="detail-item">
                    <strong>Status:</strong> 
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(selectedProject.status) }}
                    >
                      {selectedProject.status}
                    </span>
                  </div>
                </div>

                <div className="modal-technologies">
                  <strong>Technologies:</strong>
                  <div className="tech-list">
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-highlights">
                  <strong>Key Features:</strong>
                  <ul>
                    {selectedProject.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-links">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link"
                  >
                    <FiGithub /> View Code
                  </a>
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-link primary"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
