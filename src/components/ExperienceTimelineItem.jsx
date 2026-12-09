import checkIsCurrentJob from '../utils/checkIsCurrentJob'

// One job on the Experience timeline: a dot on the rail, the dates, the role, the company and the tasks.
// The current job gets the "is-current" class, so CSS fills its dot in green.
function ExperienceTimelineItem({ job }) {
    const isCurrent = checkIsCurrentJob(job)

    return (
        <li className={isCurrent ? 'timeline-item is-current' : 'timeline-item'} data-reveal>
            <span className="timeline-dot" aria-hidden="true" />

            <p className="timeline-date">{job.startDate} – {job.endDate}</p>
            <h3>{job.role}</h3>
            <p className="timeline-company">{job.company}</p>

            <ul className="timeline-tasks">
                {job.tasks.map((task) => (
                    <li key={task}>{task}</li>
                ))}
            </ul>
        </li>
    )
}

export default ExperienceTimelineItem
