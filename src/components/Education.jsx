import "../styles/Education.css"



function Education({ globalHidden }) {
    return (
        <div className={`Education ${globalHidden ? 'Hide' : ''}`} id="education">
            <h2>ÉDUCATION</h2>
            <div>
                <div>
                    <h3>MASTER 2 GÉNIE DES SYSTÈMES INDUSTRIELS ET TERTIAIRES ( USTHB ) &#x2022; 2022 - 2024 </h3>
                    <ul>
                        <li>Formation axée sur la régulation, la modélisation et la conception de systèmesindustriels intelligents, avec une maîtrise des équipements automatisés.</li>
                        <li>Surveillance et Commande en Temps Réel des Pompes via UMC100 et ABBAC500.</li>
                    </ul>
                </div>
                <div>
                    <h3>LICENCE ÉLECTROTECHNIQUE ( USTHB ) &#x2022; 2018 - 2022</h3>
                    <ul>
                        <li>Formation en électrotechnique appliquée, centrée sur les systèmes asservis, lesméthodes numériques et la théorie du champ électromagnétique.</li>
                        <li>Récupération d’énergie lors du freinage d’une machine AC.</li>
                    </ul>
                </div>
                <div>
                    <h3>BAC SCIENTIFIQUE ( LYCÉE KASDI MERBAH ) &#x2022; 2015 - 2018</h3>
                    <ul>
                        <li>Formation scientifique axée sur les mathématiques, la physique et les sciences fondamentales.</li>
                        <li>Développement de solides bases analytiques, logiques et méthodologiques utiles aux études d’ingénierie.</li>
                    </ul>
                </div>
            </div>

        </div>
    )
}

export default Education;