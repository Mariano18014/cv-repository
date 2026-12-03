import { View, Text } from '@react-pdf/renderer'
import cvStyles from '../cvStyles'

function CvSection({ title, children }) {
    return (
        <View style={cvStyles.section}>
            {/* minPresenceAhead avoids leaving a section title alone at the bottom of a page */}
            <Text style={cvStyles.sectionTitle} minPresenceAhead={40}>
                {title}
            </Text>

            {children}
        </View>
    )
}

export default CvSection
