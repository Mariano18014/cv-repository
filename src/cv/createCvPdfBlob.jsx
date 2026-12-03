import { pdf } from '@react-pdf/renderer'
import CvDocument from './CvDocument'

// Creates the CV PDF in the browser from the website data.
async function createCvPdfBlob() {
    const pdfBlob = await pdf(<CvDocument />).toBlob()
    return pdfBlob
}

export default createCvPdfBlob
