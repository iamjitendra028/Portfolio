import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload, FaEnvelope } from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';
import styles from './Hero.module.css';

const Hero = () => {
  const hologramRef = useRef(null);
  const [hologramTransform, setHologramTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glowIntensity, setGlowIntensity] = useState(0.15);

  const handleHologramMove = (e) => {
    if (!hologramRef.current) return;
    const rect = hologramRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    setHologramTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
    setGlowIntensity(0.25);
  };

  const handleHologramLeave = () => {
    setHologramTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowIntensity(0.15);
  };

  return (
    <section className={styles.heroSection} id="home">
      <div className={styles.heroContent}>
        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.badge}>
            <TypeAnimation
              sequence={[
                'Cybersecurity Enthusiast',
                2000,
                'SOC Analyst',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
          <h1 className={styles.title}>
            Hello, I'm <br />
            <span className={styles.nameHighlight}>Jitendra Prajapat</span>
          </h1>
          <p className={styles.description}>
            Focused on SOC Operations & Penetration Testing.
          </p>

          <div className={styles.buttonGroup}>
            <button
              className={styles.primaryBtn}
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <a
              href="/resume.pdf"
              download="Jitendra_Prajapat_Resume.pdf"
              className={styles.secondaryBtn}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              Resume <FaDownload />
            </a>
          </div>

          <div className={styles.socialLinks}>
            <a href="mailto:iamjitendra028@gmail.com" className={styles.socialIcon} title="Email: iamjitendra028@gmail.com"><FaEnvelope size={20} /></a>
            <a href="https://x.com/iamjitendra028" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaTwitter size={20} /></a>
            <a href="https://www.linkedin.com/in/iamjitendra028" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaLinkedin size={20} /></a>
            <a href="https://github.com/iamjitendra028" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaGithub size={20} /></a>
          </div>
        </motion.div>

        <motion.div
          className={styles.imageContent}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {/* 3D Holographic Avatar Card */}
          <div
            ref={hologramRef}
            className={styles.hologramCard}
            style={{ transform: hologramTransform }}
            onMouseMove={handleHologramMove}
            onMouseLeave={handleHologramLeave}
          >
            {/* Orbit rings */}
            <div className={styles.orbitRing1} />
            <div className={styles.orbitRing2} />
            <div className={styles.orbitRing3} />

            {/* Avatar */}
            <div className={styles.mascotWrapper}>
              <img src="/src/assets/avator.png" alt="Hero Graphic" className={styles.mascotImg} onError={(e) => e.target.style.display = 'none'} />
            </div>

            {/* Holographic glow */}
            <div
              className={styles.hologramGlow}
              style={{ opacity: glowIntensity }}
            />

            {/* Scan line across hologram */}
            <div className={styles.hologramScanline} />

            {/* Corner brackets */}
            <div className={`${styles.bracket} ${styles.bracketTL}`} />
            <div className={`${styles.bracket} ${styles.bracketTR}`} />
            <div className={`${styles.bracket} ${styles.bracketBL}`} />
            <div className={`${styles.bracket} ${styles.bracketBR}`} />
          </div>
        </motion.div>
      </div>

      {/* Particle Background Element */}
      <div className={styles.particleBg}></div>
    </section>
  );
};

export default Hero;
