import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Intro.css';

const threatLogs = [
  'SCANNING PORTS...',
  'RESOLVING HOSTS...',
  'FIREWALL: OK',
  'IP: 192.168.10.42',
  'SSL: TRUSTED',
  'IDS STATUS: UP',
  'LOGGING INTERFACES',
  'INTEGRITY: SECURE',
  'THREAT LEVEL: 0',
  'ACCESS GRANTED',
];

const Intro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentLog, setCurrentLog] = useState('');
  const [radarDegrees, setRadarDegrees] = useState(0);

  // Speed up loading process (1.6s) to ensure high performance
  useEffect(() => {
    let frame;
    let start = null;
    const duration = 1600;

    const easeOutQuad = (t) => t * (2 - t);

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const rawProgress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuad(rawProgress);
      const currentProgress = Math.floor(easedProgress * 100);

      setProgress(currentProgress);
      setRadarDegrees(currentProgress * 3.6); // 360 degrees sweep

      // Select log message based on progress
      const logIndex = Math.floor((currentProgress / 100) * threatLogs.length);
      setCurrentLog(threatLogs[Math.min(logIndex, threatLogs.length - 1)]);

      if (rawProgress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setProgress(100);
        setRadarDegrees(360);
        setCurrentLog('ACCESS GRANTED');
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <motion.div
      className="intro-container"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Cybersecurity Radar Scan HUD Backdrop */}
      <div className="radar-grid" />
      <div className="radar-circles-bg" />

      {/* Main concentric Straight HUD Scanner */}
      <div className="hud-radar-scanner">
        {/* Outer Rotating Target Ring */}
        <div className="radar-ring outer-ring" />

        {/* Inner Compass Ring */}
        <div className="radar-ring inner-ring" />

        {/* Degree ticks */}
        <div className="radar-degree-ring" />

        {/* Rotating sweep hand */}
        <div 
          className="radar-sweep-hand" 
          style={{ transform: `rotate(${radarDegrees}deg)` }}
        />

        {/* Central Display Panel */}
        <div className="radar-core">
          {/* Circular progress bar fill */}
          <svg className="radar-svg-progress" viewBox="0 0 100 100">
            <circle 
              className="progress-bg"
              cx="50" 
              cy="50" 
              r="44" 
            />
            <motion.circle 
              className="progress-fill"
              cx="50" 
              cy="50" 
              r="44" 
              strokeDasharray="276"
              strokeDashoffset={276 - (276 * progress) / 100}
            />
          </svg>

          {/* Central Counter Readout */}
          <div className="counter-readout">
            <span className="counter-val">{String(progress).padStart(3, '0')}</span>
            <span className="counter-lbl">SEC</span>
          </div>
        </div>

        {/* Floating HUD status labels around the radar */}
        <div className="hud-data-label label-top-left">SYS_STATUS: ACTIVE</div>
        <div className="hud-data-label label-top-right">SECURE_LINK: TRUE</div>
        <div className="hud-data-label label-bottom-left">THREAT_INTEL: OK</div>
        <div className="hud-data-label label-bottom-right">NODE_ID: SOC_028</div>
      </div>

      {/* Bottom Status Panel */}
      <div className="hud-status-panel">
        <div className="scanner-line" />
        <div className="status-title">RECON SCANNER INITIALIZATION</div>
        <div className="status-log">{currentLog}</div>
      </div>

      {/* Crosshair target overlays */}
      <div className="hud-crosshair cross-h" />
      <div className="hud-crosshair cross-v" />
      
      {/* Corner Bracket Borders */}
      <div className="intro-corner intro-corner-tl" />
      <div className="intro-corner intro-corner-tr" />
      <div className="intro-corner intro-corner-bl" />
      <div className="intro-corner intro-corner-br" />
    </motion.div>
  );
};

export default Intro;
