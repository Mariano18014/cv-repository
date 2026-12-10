import ProjectGallery from './ProjectGallery'

// One project: its screenshots, what kind of work it was, what it does and the technologies used.
function ProjectCard({ project }) {
    return (
        <article className="project-card" data-reveal>
            <ProjectGallery screenshots={project.screenshots} />

            <div className="project-details">
                <div className="project-header">
                    <p className="project-type">{project.type}</p>
                    <p className="project-status">{project.status}</p>
                </div>

                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                    {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                    ))}
                </ul>

                <ul className="project-stack" aria-label="Tecnologías">
                    {project.stack.map((technology) => (
                        <li key={technology}>{technology}</li>
                    ))}
                </ul>
            </div>
        </article>
    )
}

export default ProjectCard
