import { Document, Page } from '@react-pdf/renderer'
import cvStyles from './cvStyles'
import CvHeader from './components/CvHeader'
import CvProfile from './components/CvProfile'
import CvExperience from './components/CvExperience'
import CvEducation from './components/CvEducation'
import CvSkills from './components/CvSkills'
import profile from '../data/profile'
import disableHyphenation from './disableHyphenation'

disableHyphenation()

// Single-column layout with real text, so applicant tracking systems (ATS) can read it.
function CvDocument() {
    return (
        <Document title={`CV - ${profile.name}`} author={profile.name} language="es">
            <Page size="A4" style={cvStyles.page}>
                <CvHeader />
                <CvProfile />
                <CvExperience />
                <CvSkills />
                <CvEducation />
            </Page>
        </Document>
    )
}

export default CvDocument
