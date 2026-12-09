// The job still in progress has "Actualidad" as its end date (see src/data/experience.js).
const CURRENT_END_DATE = 'Actualidad'

// Checks whether a job is the one the person is doing right now.
function checkIsCurrentJob(job) {
    return job.endDate === CURRENT_END_DATE
}

export default checkIsCurrentJob
