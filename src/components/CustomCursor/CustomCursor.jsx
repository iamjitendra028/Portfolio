import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Use MotionValues for high-performance cursor tracking without React re-renders
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Add smooth spring physics for the custom outline target
  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const outlineX = useSpring(useMotionValue(0), springConfig);
  const outlineY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768) {
      setIsTouchDevice(true);
      return;
    }

    const updateMousePosition = (e) => {
      // Direct high-speed updates bypassing React State
      mouseX.set(e.clientX - 4);
      mouseY.set(e.clientY - 4);
      outlineX.set(e.clientX - 20);
      outlineY.set(e.clientY - 20);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      if (target.tagName.toLowerCase() === 'button' || 
          target.tagName.toLowerCase() === 'a' || 
          target.closest('button') || 
          target.closest('a') ||
          target.tagName.toLowerCase() === 'input' ||
          target.tagName.toLowerCase() === 'textarea' ||
          target.tagName.toLowerCase() === 'select') {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, outlineX, outlineY]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* High-speed dot cursor */}
      <motion.div
        className={styles.cursorDot}
        style={{
          x: mouseX,
          y: mouseY,
          opacity: isHovering ? 0 : 1,
        }}
      />
      {/* Lag-free target custom crosshairs outline */}
      <motion.div
        className={styles.cursorOutline}
        style={{
          x: outlineX,
          y: outlineY,
          scale: isHovering ? 1.25 : 1,
          borderColor: isHovering ? '#ff4d4d' : '#4da6ff'
        }}
      >
        <div className={styles.crosshairTop} style={{ backgroundColor: isHovering ? '#ff4d4d' : '#4da6ff' }} />
        <div className={styles.crosshairBottom} style={{ backgroundColor: isHovering ? '#ff4d4d' : '#4da6ff' }} />
        <div className={styles.crosshairLeft} style={{ backgroundColor: isHovering ? '#ff4d4d' : '#4da6ff' }} />
        <div className={styles.crosshairRight} style={{ backgroundColor: isHovering ? '#ff4d4d' : '#4da6ff' }} />
      </motion.div>
    </>
  );
};

export default CustomCursor;
