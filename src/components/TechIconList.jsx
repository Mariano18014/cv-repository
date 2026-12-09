import TechIcon from './TechIcon'

function TechIconList({ technologies }) {
    return (
        <ul className="tech-icon-list">
            {technologies.map((technology) => (
                <li key={technology.name}>
                    <TechIcon icon={technology.icon} />
                    <span>{technology.name}</span>
                </li>
            ))}
        </ul>
    )
}

export default TechIconList
