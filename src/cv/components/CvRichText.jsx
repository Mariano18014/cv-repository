import { Text } from '@react-pdf/renderer'
import cvStyles from '../cvStyles'

// PDF version of src/components/RichText.jsx: highlighted segments are rendered in bold.
function CvRichText({ segments }) {
    return (
        <Text style={cvStyles.paragraph}>
            {segments.map((segment, index) => (
                <CvRichTextSegment key={index} segment={segment} />
            ))}
        </Text>
    )
}

function CvRichTextSegment({ segment }) {
    if (typeof segment === 'string') {
        return segment
    }

    return <Text style={cvStyles.strong}>{segment.strong}</Text>
}

export default CvRichText
