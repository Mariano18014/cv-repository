function ExperienceCard({ job }) {
    return (
        <article>
            <h3>{job.role}</h3>
            <span>{job.company} | {job.startDate} - {job.endDate}</span>

            <ul>
                {job.tasks.map((task) => (
                    <li key={task}>{task}</li>
                ))}
            </ul>
        </article>
    )
}

export default ExperienceCard
