import '../styles/App.css';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Footer from '../components/Footer';
import { useState } from 'react';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [globalHidden, setGlobalHidden] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="App">
      <div className='FirstComponent'>
        <Header
          setGlobalHidden={setGlobalHidden}
          globalHidden={globalHidden}
          toggleMenu={toggleMenu}
          menuOpen={menuOpen}
        ></Header>
        <Hero></Hero>
      </div>
      <About></About>
      <Experience id="exp"></Experience>
      <Education id="education"></Education>
      <Skills id="skills"></Skills>
      <Footer id="contact"></Footer>
      <p className='copyright'>Copyright © Mezouri 2025</p>
    </div>
  );
}

export default App;
