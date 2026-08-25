import React from 'react';
import styles from './FloatingShapes.module.css';

const FloatingShapes = () => {
  return (
    <div className={styles.shapesContainer} aria-hidden="true">
      <div className={`${styles.shape} ${styles.shape1}`}>
        <div className={styles.ring} />
      </div>

      <div className={`${styles.shape} ${styles.shape2}`}>
        <div className={styles.diamond} />
      </div>

      <div className={`${styles.shape} ${styles.shape3}`}>
        <div className={styles.hexagon} />
      </div>
    </div>
  );
};

export default FloatingShapes;
