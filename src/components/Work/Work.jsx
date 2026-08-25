import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import styles from './Work.module.css';

const projects = [
  {
    name: 'Cybersecurity Home Lab Setup',
    description: 'Designed and deployed an isolated active directory laboratory environment for security auditing. Configured PFSense firewall, SIEM logging (Splunk), Windows Server DC, and Kali Linux for threat emulation.',
    language: 'Virtualization',
    github: 'https://github.com/iamjitendra028',
    tags: ['Active Directory', 'Splunk', 'pfSense', 'VBox'],
  },
  {
    name: 'Integrated Recon Suite',
    description: 'A comprehensive reconnaissance toolkit for cybersecurity professionals. Automates network discovery, port scanning, and information gathering into a unified workflow.',
    language: 'Python',
    github: 'https://github.com/iamjitendra028/Integrated-Recon-Suite',
    tags: ['Python', 'Nmap', 'Recon'],
  },
  {
    name: 'KeyLogger',
    description: 'A keystroke logging tool built for educational purposes and authorized security testing. Demonstrates input capture techniques and data exfiltration methods.',
    language: 'Python',
    github: 'https://github.com/iamjitendra028/KeyLogger',
    tags: ['Python', 'Security'],
  },
  {
    name: 'Sanjeevani Rakta',
    description: 'A blood bank management system enabling donor registration, blood inventory tracking, and request handling for hospitals and blood banks.',
    language: 'PHP',
    github: 'https://github.com/iamjitendra028/Sanjeevani_Rakta',
    tags: ['PHP', 'MySQL', 'Web App'],
  },
  {
    name: 'Predictive Analytics Contract',
    description: 'A predictive analytics dashboard with contract data visualization and trend analysis using modern web technologies.',
    language: 'HTML',
    github: 'https://github.com/iamjitendra028/Predictive_Analytics_Contract',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
];

const Work = () => {
  return (
    <section className={styles.workSection} id="work">
      <motion.div 
        className={styles.workHeader}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={styles.sectionTitle}>My Work</h2>
        <p className={styles.sectionSubtitle}>Selected projects from my cybersecurity & development portfolio</p>
      </motion.div>

      <div className={styles.projectsContainer}>
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.projectLink}
            >
              <div className={styles.projectCard}>
                <div className={styles.projectTop}>
                  <div className={styles.folderIcon}>
                    <FaFolder size={40} color="#4da6ff" />
                  </div>
                  <div className={styles.projectLinks}>
                    <FaGithub size={22} />
                  </div>
                </div>
                
                <h3 className={styles.projectTitleText}>{project.name}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.projectTech}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.techTag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.projectHoverOverlay}>
                  <span className={styles.viewLinkText}>
                    VIEW REPOSITORY <FaExternalLinkAlt size={12} style={{ marginLeft: '6px' }} />
                  </span>
                </div>
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Work;
