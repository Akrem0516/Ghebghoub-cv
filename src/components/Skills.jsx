import "../styles/Skills.css"

function Skills({ globalHidden }) {
    return (
        <div className={`Skills ${globalHidden ? 'Hide' : ''}`} id="skills">
            <h2>COMPÉTENCES</h2>
            <div className="SkillsSection">
                <div>
                    <ul>
                        <li>Conception, câblage et mise en service d’armoires électriques basse tension.</li>
                        <li>Programmation d’automates et intégration de systèmes de contrôle et supervision industrielle.</li>
                    </ul>
                </div>
                <div className="Programmes">
                    <h3>PROGRAMMES</h3>
                    <div>
                        <p>AutoCAD</p>
                        <p>Caneco BT</p>
                        <p>XL Pro</p>
                        <p>EPLAN</p>
                        <p>TIA Portal</p>
                        <p>DIALux</p>
                        <p>MS Office</p>
                    </div>
                </div>
                <div className="Languages">
                    <h3>LANGUES</h3>
                    <div>
                        <p>Arabe</p>
                        <p>Anglais</p>
                        <p>Français</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Skills