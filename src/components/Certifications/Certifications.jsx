import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import styles from './Certifications.module.css';

// Import local PNG images uploaded by user
import googleCertImg from './google-cybersecurity-professional-certificate-v2.png';
import ethicalHackerImg from './ethical-hacker.png';
import githubFoundationsImg from './github-foundations.png';

const credlyBadges = [
  {
    title: 'Google Cybersecurity Professional Certificate',
    url: 'https://www.credly.com/badges/dd74ab6e-6e28-47df-9caa-9f9ea5eaa33e/public_url',
    image: googleCertImg,
    issuer: 'Google / Coursera'
  },
  {
    title: 'Ethical Hacker',
    url: 'https://www.credly.com/badges/a0d99d5d-d8fb-4328-806e-5626646695dd/public_url',
    image: ethicalHackerImg,
    issuer: 'Cisco'
  },
  {
    title: 'GitHub Foundations',
    url: 'https://www.credly.com/badges/e46e01ef-744e-467f-8ab2-07d89c2a4c7a/public_url',
    image: githubFoundationsImg,
    issuer: 'GitHub'
  }
];

const Certifications = () => {
  return (
    <section className={styles.certsSection} id="certifications">
      <div className={styles.container}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Certifications
        </motion.h2>

        {/* Live Interactive Credly Badges */}
        <div className={styles.badgeSection}>
          <motion.h3 
            className={styles.subTitle}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            viewport={{ once: true }}
          >
            Verified Credentials
          </motion.h3>
          <div className={styles.badgeGrid}>
            {credlyBadges.map((badge, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <a 
                  href={badge.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.badgeLink}
                >
                  <div className={styles.badgeCard}>
                    <div className={styles.imageWrapper}>
                      <img 
                        src={badge.image} 
                        alt={badge.title} 
                        className={styles.badgeImg} 
                      />
                    </div>
                    
                    <div className={styles.badgeInfo}>
                      <h4 className={styles.badgeTitleText}>{badge.title}</h4>
                      <p className={styles.badgeIssuerText}>{badge.issuer}</p>
                    </div>

                    <div className={styles.badgeHoverOverlay}>
                      <span className={styles.verifyLinkText}>
                        VERIFY CREDENTIAL <FaExternalLinkAlt size={12} style={{ marginLeft: '6px' }} />
                      </span>
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
