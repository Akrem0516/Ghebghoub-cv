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
  const linkClicked = () => {
    setMenuOpen(false);
    setGlobalHidden(false);
  };

  return (
    <div className="App">
      <div className='FirstComponent'>
        <Header
          setGlobalHidden={setGlobalHidden}
          globalHidden={globalHidden}
          toggleMenu={toggleMenu}
          menuOpen={menuOpen}
          linkClicked={linkClicked}
        ></Header>
        <Hero globalHidden={globalHidden}></Hero>
      </div>
      <About globalHidden={globalHidden} ></About>
      <Experience id="exp" globalHidden={globalHidden} ></Experience>
      <Education id="education" globalHidden={globalHidden} ></Education>
      <Skills id="skills" globalHidden={globalHidden} ></Skills>
      <Footer id="contact" globalHidden={globalHidden} ></Footer>
      <p className='copyright' >Copyright © Mezouri 2025</p>
    </div>
  );
}

export default App;
