import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import styles from './Experience.module.css';

const timelineData = [
  {
    type: 'work',
    title: 'VAPT Intern',
    org: 'CYBEROPS INFOSEC LLP, Jaipur',
    date: 'Jun 2025 – Aug 2025',
    desc: 'Performed VAPT on 4 live websites against OWASP Top 10. Conducted security audits using manual techniques and industry-standard tools (Burp Suite, Nmap).',
    icon: <FaBriefcase />
  },
  {
    type: 'edu',
    title: 'B.Tech in Computer Science Engineering',
    org: 'Poornima Institute Of Engineering And Technology, Jaipur',
    date: 'Sep 2023 – Present',
    desc: 'CGPA: 8.3. Focused on computer science fundamentals and cybersecurity.',
    icon: <FaGraduationCap />
  }
];

const Experience = () => {
  return (
    <section className={styles.experienceSection} id="experience">
      <div className={styles.container}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Journey
        </motion.h2>

        <div className={styles.pipeline}>
          {/* Animated pipeline track line */}
          <div className={styles.pipelineTrack}>
            <motion.div
              className={styles.pipelineFill}
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
            />
          </div>

          {timelineData.map((item, index) => (
            <motion.div 
              className={styles.pipelineItem} 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.3 }}
            >
              {/* Pipeline node check points */}
              <div className={styles.pipelineNode}>
                <div className={styles.nodeIcon}>
                  {item.icon}
                </div>
                <div className={styles.nodePulse} />
              </div>

              {/* Pipeline Content Card */}
              <div className={styles.pipelineCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardType}>
                    {item.type === 'work' ? '💼 WORK' : '🎓 EDUCATION'}
                  </span>
                  <span className={styles.cardDate}>{item.date}</span>
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <h4 className={styles.cardOrg}>{item.org}</h4>
                <p className={styles.cardDesc}>{item.desc}</p>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
