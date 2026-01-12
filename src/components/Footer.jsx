import '../styles/Footer.css'
import Linkedin from "../assets/linkedin.svg"
import Facebook from "../assets/facebook.svg"
import Form from './Form'

function Footer({ globalHidden }) {
    const LinkToFacebook = () => {
        window.open('https://www.facebook.com/ghebghoub09', "_blank")
    }
    const LinkToLinkedin = () => {
        window.open('https://www.linkedin.com/in/ghebghoub-abdelmalek/', '_blank');
    }
    return (
        <footer id='contact' className={globalHidden ? 'Hide' : ''}>
            <div className='Quick-id'>
                <h2>COORDONNÉES</h2>
                <div className='item'>
                    <p className='title'>PHONE</p>
                    <p className='details'>+213-782-188-032</p>
                </div>
                <div className='item'>
                    <p className='title'>EMAIL</p>
                    <p className='details'>ghebghoub.abdelmalek@gmail.com</p>
                </div>
                <div className='item'>
                    <p className='title'>RÉSEAUX SOCIAUX</p>
                    <span className='Logos'>
                        <img src={Linkedin} alt="Linkedin Logo" onClick={LinkToLinkedin} className='Linkedin' />
                        <img src={Facebook} alt="Facebook Logo" onClick={LinkToFacebook} className='facebook' />
                    </span>
                </div>
            </div>
            <div className='Contact'>
                <h2>CONTACT</h2>
                <Form></Form>
            </div>
        </footer>
    )
}

export default Footer