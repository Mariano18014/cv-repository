import { View, Text } from '@react-pdf/renderer'
import CvSection from './CvSection'
import cvStyles from '../cvStyles'
import technologyCategories from '../../data/technologyCategories'
import getTechnologyNames from '../../utils/getTechnologyNames'

function CvSkills() {
    return (
        <CvSection title="Conocimientos técnicos">
            {technologyCategories.map((category) => (
                <CvSkillRow key={category.title} category={category} />
            ))}
        </CvSection>
    )
}

function CvSkillRow({ category }) {
    const technologyNames = getTechnologyNames(category)

    return (
        <View style={cvStyles.skillRow} wrap={false}>
            <Text style={cvStyles.skillCategory}>{category.title}</Text>
            <Text style={cvStyles.skillList}>{technologyNames.join(', ')}</Text>
        </View>
    )
}

export default CvSkills
