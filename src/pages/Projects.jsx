import '../styles/Projects.css'
import SectionTitle from '../components/SectionTitle'
import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

function Projects() {
    return (
        <section id="projects">
            <SectionTitle>Proyectos</SectionTitle>

            <div className="project-list">
                {projects.map((project) => (
                    <ProjectCard key={project.name} project={project} />
                ))}
            </div>
        </section>
    )
}

export default Projects
