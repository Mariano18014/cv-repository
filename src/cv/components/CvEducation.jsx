import { View, Text } from '@react-pdf/renderer'
import CvSection from './CvSection'
import cvStyles from '../cvStyles'
import education from '../../data/education'

function CvEducation() {
    return (
        <CvSection title="Formación">
            {education.map((entry) => (
                <CvEducationEntry key={entry.name} entry={entry} />
            ))}
        </CvSection>
    )
}

function CvEducationEntry({ entry }) {
    return (
        <View style={cvStyles.educationEntry} wrap={false}>
            <Text>
                <Text style={cvStyles.entryTitle}>{entry.name}</Text>
                <Text style={cvStyles.entryDetails}>
                    {'   '}{entry.institution} | {entry.startDate} - {entry.endDate} | {entry.status}
                </Text>
            </Text>
        </View>
    )
}

export default CvEducation
