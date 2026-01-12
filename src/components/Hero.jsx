import ProfilePic from "../assets/Picture.png";
import '../styles/Hero.css';


function Hero({ globalHidden }) {
    return (
        <section className={`Hero ${globalHidden ? 'Hide' : ''}`}>
            <h1>ABDELMALEK GHEBGHOUB</h1>
            <h2>INGÉNIEUR ÉLECTRIQUE</h2>
            <h3>CHEF D'ATELIER</h3>
            <img src={ProfilePic} alt="My Profile" />
        </section>
    );
}

export default Hero;
