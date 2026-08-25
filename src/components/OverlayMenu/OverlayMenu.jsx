import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import styles from './OverlayMenu.module.css';

export default function OverlayMenu({ isOpen, onClose }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  
  // Radial animation coordinates based on device type
  const origin = isMobile ? '95% 8%' : '50% 8%'; 

  const items = ['Home', 'About', 'Skills', 'Experience', 'Certifications', 'Work', 'Contact'];

  return (
    <AnimatePresence onExitComplete={onClose}>
      {isOpen && (
        <motion.div
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }} // Elegant easing curves
          className={styles.overlayContainer}
        >
          <button
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close Menu"
          >
            <FiX size={32} />
          </button>

          <ul className={styles.menuList}>
            {items.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={styles.menuItem}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={onClose}
                  className={styles.menuLink}
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
