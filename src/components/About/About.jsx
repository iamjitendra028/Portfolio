import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.aboutSection} id="about">
      <motion.div
        className={styles.aboutContent}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className={styles.sectionTitle}>About Me</h2>

        <div className={styles.aboutGrid}>
          <div className={styles.profileCard}>
            <div className={styles.profileImageWrapper}>
              {/* Using the avatar image */}
              <img src="/src/assets/MY PIC.jpg" alt="Profile" className={styles.profileImg} onError={(e) => e.target.style.display = 'none'} />
            </div>

            <div className={styles.profileInfo}>
              <h3 className={styles.name}>Jitendra Kumar Prajapat</h3>
              <p className={styles.role}>Cybersecurity Enthusiast & SOC Analyst Candidate</p>

              <div className={styles.bioContainer}>
                <p className={styles.paragraph}>
                  I am a motivated Computer Science Engineering student with a hands-on foundation in cybersecurity, built through Vulnerability Assessment & Penetration Testing (VAPT), network reconnaissance, and log/traffic analysis. Currently building SIEM (Splunk) and cloud security (AWS) skills to support real-time security monitoring.
                </p>
                <p className={styles.paragraph}>
                  I have practical experience identifying, documenting, and reporting security vulnerabilities. My skills encompass tools like Nmap, Wireshark, Burp Suite, and the OWASP Top 10 framework. I am eager to grow into a SOC Analyst role under an experienced SOC team.
                </p>
              </div>

              <div className={styles.statsGrid}>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Internships</span>
                  <span className={styles.statValue}>1</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Specialty</span>
                  <span className={styles.statValue}>Cybersecurity</span>
                </div>
                <div className={styles.statBox}>
                  <span className={styles.statLabel}>Focus</span>
                  <span className={styles.statValue}>VAPT & SOC</span>
                </div>
              </div>

              <div className={styles.buttonGroup}>
                <button
                  className={styles.primaryBtn}
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Projects
                </button>
                <button
                  className={styles.secondaryBtn}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
