import '../styles/Experience.css'
import SectionTitle from '../components/SectionTitle'
import ExperienceCard from '../components/ExperienceCard'
import experience from '../data/experience'

function Experience() {
    return (
        <section id="experience">
            <SectionTitle>Experiencia</SectionTitle>

            <div className="experience-list">
                {experience.map((job) => (
                    <ExperienceCard key={job.company} job={job} />
                ))}
            </div>
        </section>
    )
}

export default Experience
