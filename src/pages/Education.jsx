import '../styles/Education.css'
import SectionTitle from '../components/SectionTitle'
import EducationCard from '../components/EducationCard'
import education from '../data/education'

function Education() {
    return (
        <section id="education">
            <SectionTitle>Formación</SectionTitle>

            <div className="education-list" data-reveal>
                {education.map((entry) => (
                    <EducationCard key={entry.name} entry={entry} />
                ))}
            </div>
        </section>
    )
}

export default Education
