import CvSection from './CvSection'
import CvRichText from './CvRichText'
import profile from '../../data/profile'

function CvProfile() {
    return (
        <CvSection title="Perfil">
            {profile.about.map((paragraph, index) => (
                <CvRichText key={index} segments={paragraph} />
            ))}
        </CvSection>
    )
}

export default CvProfile
