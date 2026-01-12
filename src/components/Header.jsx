import '../styles/Header.css';
import { Hamburger } from './Hamburger';
import { useEffect } from 'react';


function Header({ setGlobalHidden, globalHidden, toggleMenu, menuOpen, linkClicked }) {
    useEffect(() => {
        if (menuOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }

        // Cleanup (important)
        return () => document.body.classList.remove('no-scroll');
    }, [menuOpen]);
    return (
        <header>
            <Hamburger
                onClick={toggleMenu}
                setGlobalHidden={setGlobalHidden}
                globalHidden={globalHidden}
            />
            <div className={menuOpen ? 'open' : 'menu'} >
                <nav>
                    <a href="/" onClick={linkClicked}>HOME</a>
                    <a href="#exp" onClick={linkClicked}>EXPÉRIENCE</a>
                    <a href="#education" onClick={linkClicked}>ÉDUCATION</a>
                    <a href="#skills" onClick={linkClicked}>COMPÉTENCES</a>
                    <a href="#contact" onClick={linkClicked}>CONTACT</a>
                </nav>
                <a
                    className='cv-btn'
                    href="https://drive.google.com/file/d/1LtkWu_jowJK6wBNbJCC0cYDsaa38G6Fz/view?usp=drive_link"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    TÉLÉCHARGER MON CV
                </a>
            </div>
        </header>
    );

}

export default Header;
