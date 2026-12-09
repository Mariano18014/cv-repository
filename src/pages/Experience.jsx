import '../styles/Experience.css'
import SectionTitle from '../components/SectionTitle'
import ExperienceTimelineItem from '../components/ExperienceTimelineItem'
import experience from '../data/experience'

// <ol>: the jobs are an ordered sequence (most recent first), so screen readers announce them as such.
function Experience() {
    return (
        <section id="experience">
            <SectionTitle>Experiencia</SectionTitle>

            <ol className="timeline">
                {experience.map((job) => (
                    <ExperienceTimelineItem key={job.company} job={job} />
                ))}
            </ol>
        </section>
    )
}

export default Experience
