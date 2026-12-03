function EducationCard({ entry }) {
    return (
        <article className="education-card">
            <div className="education-card-header">
                <span className="education-type">{entry.type}</span>
                <span className="education-status">{entry.status}</span>
            </div>

            <h3>{entry.name}</h3>

            <span className="education-details">
                {entry.institution} | {entry.startDate} - {entry.endDate}
            </span>
        </article>
    )
}

export default EducationCard
