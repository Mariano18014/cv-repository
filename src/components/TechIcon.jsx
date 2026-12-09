// Monochrome logo of a technology. It is filled with the current text color, so CSS decides its color.
// aria-hidden: the technology name is already written next to it, so screen readers do not need the drawing.
function TechIcon({ icon }) {
    return (
        <svg className="tech-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon.path} />
        </svg>
    )
}

export default TechIcon
