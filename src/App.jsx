import { lazy } from 'react';
import { MotionConfig } from 'framer-motion';
import Canvas3DWrapper from './components/Canvas3DWrapper.jsx';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';
import './App.css';

const AmbientBackground3D = lazy(() =>
  import('./components/three/AmbientBackground3D.jsx')
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Canvas3DWrapper
          className="app-ambient-bg"
          disableOnMobile
          fallback={<div className="app-ambient-fallback" aria-hidden="true" />}
        >
          {({ isActive }) => <AmbientBackground3D isActive={isActive} />}
        </Canvas3DWrapper>

        <Navbar />
        <main id="main-content" className="app-main">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
