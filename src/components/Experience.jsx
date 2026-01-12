import '../styles/Experience.css'






function Experience({ id, globalHidden }) {
    return (
        <div className={`Experience ${globalHidden ? 'Hide' : ''}`} id='exp'>
            <h2>EXPÉRIENCE</h2>
            <div className='Experiences'>
                <div>
                    <h3>Ingénieur Électrique – Chef d’Atelier | SARL LTC</h3>
                    <p>Ingénieur électrique en charge des études et de la conception d’installations électriques basse tension industrielles et tertiaires,
                        incluant le dimensionnement des équipements, le choix des protections, la réalisation de schémas électriques et la conception d’armoires BT.
                        Assure le suivi global des projets en atelier, la coordination technique des équipes, le contrôle du câblage, les essais fonctionnels et
                        la validation finale avant mise en service,
                        ainsi que la gestion des demandes clients et l’élaboration de solutions techniques adaptées.</p>
                </div>
                <div>
                    <h3>Stage de Fin d’Études – Automatisme Industriel | SONATRACH</h3>
                    <p>Réalisation d’un projet d’automatisation industrielle appliqué à la supervision de moteurs 400 V,
                        comprenant la programmation et le paramétrage d’équipements ABB (UMC100, ACS500),
                        la mise en place d’un système de remontée et d’analyse des données techniques, ainsi que le développement d’une interface web dédiée au diagnostic à distance
                        et à la supervision en temps réel,
                        contribuant à l’amélioration de la maintenance et de la fiabilité des installations.</p>
                </div>
            </div>
        </div>
    )
}


export default Experience;