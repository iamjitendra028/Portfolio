import React, { useState, useEffect, useRef } from 'react';
import { useMotionValue, motion, AnimatePresence } from 'framer-motion';
import { FaPython, FaDatabase, FaAws, FaWindows, FaLinux, FaNetworkWired, FaBug, FaShieldAlt } from 'react-icons/fa';
import { SiOwasp, SiWireshark, SiSplunk, SiCplusplus, SiKalilinux } from 'react-icons/si';
import { FiX } from 'react-icons/fi';
import styles from './Skills.module.css';

export default function Skills() {
  const skills = [
    { icon: <FaShieldAlt color="#1cf2b4" />, name: 'Web Security', description: 'Expertise in securing web applications against modern threats, mitigating vulnerabilities, and ensuring robust data protection.' },
    { icon: <img src="/icons/owasp.svg" alt="OWASP" style={{ width: '64px', height: '64px', filter: 'invert(1)' }} />, name: 'OWASP Top 10', description: 'Deep understanding of the top 10 most critical web application security risks and how to prevent them in production.' },
    { icon: <img src="/icons/burpsuite-new.svg" alt="Burp Suite" style={{ width: '64px', height: '64px' }} />, name: 'Burp Suite', description: 'Proficient in using Burp Suite for advanced web application security testing, proxying traffic, and identifying exploits.' },
    { icon: <img src="/icons/nmap.png" alt="Nmap" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />, name: 'Nmap', description: 'Experienced in network discovery, port scanning, and security auditing to map out attack surfaces.' },
    { icon: <img src="/icons/wireshark.svg" alt="Wireshark" style={{ width: '64px', height: '64px', filter: 'invert(1)' }} />, name: 'Wireshark', description: 'Skilled in packet-level network protocol analysis for deep troubleshooting and security forensics.' },
    { icon: <img src="/icons/splunk.svg" alt="Splunk" style={{ width: '120px', height: '60px', objectFit: 'contain', margin: '2px 0' }} />, name: 'Splunk (SIEM)', description: 'Utilizing Splunk for monitoring, analyzing, and visualizing machine-generated data to detect security incidents.' },
    { icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" alt="Python" style={{ width: '64px', height: '64px' }} />, name: 'Python', description: 'Versatile in Python for writing automated security scripts, data analysis, and backend development.' },
    { icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" alt="C++" style={{ width: '64px', height: '64px' }} />, name: 'C++', description: 'Strong foundation in C++ for performance-critical applications and understanding memory-level vulnerabilities.' },
    { icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" alt="SQL" style={{ width: '64px', height: '64px' }} />, name: 'SQL', description: 'Managing relational databases and identifying/preventing SQL injection vulnerabilities.' },
    { icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows8/windows8-original.svg" alt="Windows" style={{ width: '64px', height: '64px' }} />, name: 'Windows', description: 'System administration, Active Directory management, and securing Windows enterprise environments.' },
    { icon: <img src="https://upload.wikimedia.org/wikipedia/commons/2/2b/Kali-dragon-icon.svg" alt="Kali Linux" style={{ width: '64px', height: '64px' }} />, name: 'Kali Linux', description: 'Primary OS for penetration testing, equipped with a comprehensive suite of security auditing tools.' },
    { icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" alt="Linux/Unix" style={{ width: '64px', height: '64px' }} />, name: 'Linux/Unix', description: 'Advanced system administration, shell scripting, and server hardening on Linux distributions.' },
  ];

  // Tripled array duplicates seamless infinite continuity
  const repeatedSkills = [...skills, ...skills, ...skills];

  const dirRef = useRef(-1); // -1 = moving Left, 1 = moving Right using ref for maximum scroll performance
  const [active, setActive] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);
  const x = useMotionValue(0);

  // Intersection Observer bounds
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting && entry.intersectionRatio > 0.1);
      },
      { threshold: 0.1 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gesture Tracker & Vector Controller
  useEffect(() => {
    if (!active || selectedSkill) return; // Pause gesture tracking when modal is open

    const onWheel = (e) => {
      dirRef.current = e.deltaY > 0 ? -1 : 1;
    };

    const onTouchStart = (e) => {
      touchY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (touchY.current === null) return;
      const delta = e.touches[0].clientY - touchY.current;
      dirRef.current = delta > 0 ? 1 : -1;
      touchY.current = e.touches[0].clientY;
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [active, selectedSkill]);

  // High-Frequency Render Loop using GPU Threading
  useEffect(() => {
    if (selectedSkill) return; // Pause animation when modal is open

    let id;
    let last = performance.now();
    const speed = 80; // Standard sliding speed

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;

      const currentX = x.get();
      const nextX = currentX + speed * dirRef.current * dt;

      // Reset coordinates cleanly at mid-scroll width
      const loopWidth = trackRef.current ? trackRef.current.scrollWidth / 3 : 0;

      if (loopWidth > 0) {
        if (nextX <= -loopWidth) {
          x.set(nextX + loopWidth);
        } else if (nextX >= 0) {
          x.set(nextX - loopWidth);
        } else {
          x.set(nextX);
        }
      }

      id = requestAnimationFrame(tick);
    };

    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [x, selectedSkill]);

  return (
    <section ref={sectionRef} id="skills" className={styles.skillsSection}>
      {/* Dynamic Blobs */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className={styles.title}
      >
        My Skills
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className={styles.subtitle}
      >
        Tools, Technologies, and Stacks I specialize in
      </motion.p>

      {/* Ticker Stage Container */}
      <div className={styles.tickerContainer}>
        <motion.div
          ref={trackRef}
          style={{ x, willChange: 'transform' }} // Forces GPU acceleration
          className={styles.track}
        >
          {repeatedSkills.map((skill, index) => (
            <div
              key={index}
              className={styles.skillItem}
              title={skill.name}
              onClick={() => setSelectedSkill(skill)}
            >
              <span className={styles.iconWrapper}>
                {skill.icon}
              </span>
              <p className={styles.skillName}>{skill.name}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <div className={styles.modalOverlay} onClick={() => setSelectedSkill(null)}>
            <motion.div
              className={styles.modalCard}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
              <button className={styles.closeBtn} onClick={() => setSelectedSkill(null)}>
                <FiX size={24} />
              </button>
              <div className={styles.modalIcon}>
                {selectedSkill.icon}
              </div>
              <h3 className={styles.modalTitle}>{selectedSkill.name}</h3>
              <p className={styles.modalDesc}>{selectedSkill.description}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
