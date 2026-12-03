import '../styles/Experience.css'
import ExperienceCard from '../components/ExperienceCard'
import experience from '../data/experience'

function Experience() {
    return (
        <section id="experience">
            <h2>Experiencia</h2>

            <div className="experience-list">
                {experience.map((job) => (
                    <ExperienceCard key={job.company} job={job} />
                ))}
            </div>
        </section>
    )
}

export default Experience
