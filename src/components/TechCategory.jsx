import TechBadgeList from './TechBadgeList'
import TechTextList from './TechTextList'

function TechCategory({ category }) {
    return (
        <div className="tech-category">
            <h3>{category.title}</h3>

            {category.type === 'badge' && <TechBadgeList technologies={category.items} />}
            {category.type === 'text' && <TechTextList items={category.items} />}
        </div>
    )
}

export default TechCategory
