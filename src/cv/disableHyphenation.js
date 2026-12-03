import { Font } from '@react-pdf/renderer'

// By default the PDF library splits long words with a hyphen ("produc-tividad").
// Returning the whole word as a single part keeps every word intact.
function disableHyphenation() {
    Font.registerHyphenationCallback((word) => [word])
}

export default disableHyphenation
