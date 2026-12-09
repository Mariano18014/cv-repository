import '../styles/SectionTitle.css'

// Main heading of a page section (Sobre mí, Experiencia, ...). Every section uses it,
// so all titles share the same size, weight and green underline. data-reveal: fades in on scroll.
function SectionTitle({ children }) {
    return <h2 className="section-title" data-reveal>{children}</h2>
}

export default SectionTitle
