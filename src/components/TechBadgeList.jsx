import buildBadgeUrl from '../utils/buildBadgeUrl'

function TechBadgeList({ technologies }) {
    return (
        <ul>
            {technologies.map((technology) => (
                <li key={technology.name}>
                    <img src={buildBadgeUrl(technology)} alt={technology.name} />
                </li>
            ))}
        </ul>
    )
}

export default TechBadgeList
