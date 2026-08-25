import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMenu } from 'react-icons/fi';
import OverlayMenu from '../OverlayMenu/OverlayMenu';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <nav className={`${styles.navbar} ${styles.visible}`}>
        <div className={styles.logo}>
          JITENDRA
        </div>
        
        {/* Desktop Menu */}
        <ul className={styles.navLinks}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#certifications">Certifications</a></li>
          <li><a href="#work">Work</a></li>
        </ul>
        
        {/* Mobile Menu Toggle */}
        <div className={styles.mobileMenuToggle} onClick={() => setMenuOpen(true)}>
          <div className={styles.hamburgerLines}>
            <span className={styles.line}></span>
            <span className={styles.line}></span>
            <span className={styles.line}></span>
          </div>
        </div>

        <div className={styles.cta}>
          <button 
            className={styles.reachOutBtn}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reach Out
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
