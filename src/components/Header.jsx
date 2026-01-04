import '../styles/Header.css';
import { Hamburger } from './Hamburger';


function Header({ setGlobalHidden, globalHidden, toggleMenu, menuOpen }) {

    return (
        <header>
            <Hamburger onClick={toggleMenu} setGlobalHidden={setGlobalHidden} globalHidden={globalHidden} />
            <nav className={menuOpen ? 'open' : ''} >
                <a href="/">HOME</a>
                <a href="#exp">EXPÉRIENCE</a>
                <a href="#education">ÉDUCATION</a>
                <a href="#skills">COMPÉTENCES</a>
                <a href="#contact">CONTACT</a>
            </nav>
            <button>TÉLÉCHARGER MON CV</button>
        </header>
    );

}

export default Header;
