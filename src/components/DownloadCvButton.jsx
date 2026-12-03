import { useState } from 'react'
import '../styles/DownloadCvButton.css'
import downloadCvPdf from '../cv/downloadCvPdf'

// Receives the class name from each section so the button matches that section's style.
function DownloadCvButton({ className }) {
    const [isGenerating, setIsGenerating] = useState(false)

    async function handleClick() {
        setIsGenerating(true)

        try {
            await downloadCvPdf()
        } catch (error) {
            console.error('Could not generate the CV PDF', error)
            window.alert('No se pudo generar el CV. Intentá de nuevo en unos segundos.')
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <button
            type="button"
            className={`download-cv-button ${className}`}
            onClick={handleClick}
            disabled={isGenerating}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1zM5 19a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1z" />
            </svg>
            {isGenerating ? 'Generando CV...' : 'Descargar CV'}
        </button>
    )
}

export default DownloadCvButton
