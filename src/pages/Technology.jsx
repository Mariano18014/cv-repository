import '../styles/Technology.css'
import TechCategory from '../components/TechCategory'
import technologyCategories from '../data/technologyCategories'

function Technology() {
    return (
        <section id="technology">
            <h2>Tech Stack</h2>

            {technologyCategories.map((category) => (
                <TechCategory key={category.title} category={category} />
            ))}
        </section>
    )
}

export default Technology
