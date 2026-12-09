import '../styles/Technology.css'
import SectionTitle from '../components/SectionTitle'
import TechCategory from '../components/TechCategory'
import technologyCategories from '../data/technologyCategories'

function Technology() {
    return (
        <section id="technology">
            <SectionTitle>Tech Stack</SectionTitle>

            {technologyCategories.map((category) => (
                <TechCategory key={category.title} category={category} />
            ))}
        </section>
    )
}

export default Technology
