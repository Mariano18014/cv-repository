import { View, Text } from '@react-pdf/renderer'
import CvSection from './CvSection'
import cvStyles from '../cvStyles'
import experience from '../../data/experience'

function CvExperience() {
    return (
        <CvSection title="Experiencia">
            {experience.map((job) => (
                <CvExperienceEntry key={job.company} job={job} />
            ))}
        </CvSection>
    )
}

// wrap={false} keeps each job on a single page instead of splitting it in two.
function CvExperienceEntry({ job }) {
    return (
        <View style={cvStyles.entry} wrap={false}>
            <Text style={cvStyles.entryTitle}>{job.role}</Text>
            <Text style={cvStyles.entryDetails}>
                {job.company} | {job.startDate} - {job.endDate}
            </Text>

            {job.tasks.map((task) => (
                <View key={task} style={cvStyles.bulletRow}>
                    <Text style={cvStyles.bullet}>•</Text>
                    <Text style={cvStyles.bulletText}>{task}</Text>
                </View>
            ))}
        </View>
    )
}

export default CvExperience
