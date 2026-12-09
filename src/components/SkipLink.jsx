import '../styles/SkipLink.css'

// First focusable element of the page: hidden until it receives keyboard focus (Tab).
// Lets keyboard and screen reader users jump past the navbar links straight to the content.
function SkipLink({ targetId }) {
    return (
        <a className="skip-link" href={`#${targetId}`}>
            Saltar al contenido
        </a>
    )
}

export default SkipLink
