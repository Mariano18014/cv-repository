import saveBlobAsFile from '../utils/saveBlobAsFile'
import profile from '../data/profile'

// Generates the CV PDF and downloads it as "CV - <name>.pdf".
async function downloadCvPdf() {
    const pdfBlob = await buildCvPdfBlob()
    const fileName = buildCvFileName()
    saveBlobAsFile(pdfBlob, fileName)
}

// The PDF library is loaded only when someone asks for the CV,
// so it does not make the initial page load heavier.
async function buildCvPdfBlob() {
    const cvPdfModule = await import('./createCvPdfBlob')
    const pdfBlob = await cvPdfModule.default()
    return pdfBlob
}

function buildCvFileName() {
    const fileName = `CV - ${profile.name}.pdf`
    return fileName
}

export default downloadCvPdf
