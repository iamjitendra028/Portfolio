import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Intro from './components/Intro/Intro';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Certifications from './components/Certifications/Certifications';
import Work from './components/Work/Work';
import Contact from './components/Contact/Contact';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Scene3D from './components/Scene3D/Scene3D';
import FloatingShapes from './components/FloatingShapes/FloatingShapes';
import './App.css';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="app-container">
      <AnimatePresence>
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>
      <CustomCursor />
      <Scene3D />
      <FloatingShapes />

      <div className="container">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Work />
        <Contact />
      </div>
      
      <footer className="footer">
        <p>© {new Date().getFullYear()} Jitendra Kumar Prajapat. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
