import TechIconList from './TechIconList'
import TechTextList from './TechTextList'

function TechCategory({ category }) {
    return (
        <div className="tech-category" data-reveal>
            <h3>{category.title}</h3>

            {category.type === 'icon' && <TechIconList technologies={category.items} />}
            {category.type === 'text' && <TechTextList items={category.items} />}
        </div>
    )
}

export default TechCategory
