import '../styles/Education.css'
import EducationCard from '../components/EducationCard'
import education from '../data/education'

function Education() {
    return (
        <section id="education">
            <h2>Formación</h2>

            <div className="education-list">
                {education.map((entry) => (
                    <EducationCard key={entry.name} entry={entry} />
                ))}
            </div>
        </section>
    )
}

export default Education
