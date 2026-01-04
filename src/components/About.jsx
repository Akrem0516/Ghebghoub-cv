import '../styles/About.css'
import Linkedin from "../assets/linkedin.svg"
import Facebook from "../assets/facebook.svg"


function About() {
    return (
        <div className="About">
            <h2>À PROPOS DE MOI</h2>
            <p>
                Ingénieur électrique spécialisé dans le dimensionnement et la conception d’armoires électriques, avec une expertise en études CFA / CFO.
                Solide expérience dans l’analyse des besoins, le calcul des puissances, le choix des équipements (protections, câbles, appareillages) et la conformité aux normes en vigueur.
                Réalisation de schémas électriques unifilaires, multifilaires et de commande, depuis la phase d’étude jusqu’à l’exécution.
                Capacité à travailler en coordination avec les équipes techniques,
                à assurer le suivi des projets et à optimiser les solutions techniques en termes de sécurité, fiabilité et coûts.
            </p>
            <div className='Logos'>
                <img src={Linkedin} alt="Linkedin Logo" className='Linkedin' />
                <img src={Facebook} alt="Facebook Logo" className='facebook' />
            </div>
        </div>
    );
}


export default About;