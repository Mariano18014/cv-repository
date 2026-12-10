import { useState } from 'react'

// Screenshots of a project: one large image and a row of thumbnails.
// Clicking a thumbnail shows that screenshot in the large image.
function ProjectGallery({ screenshots }) {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const selected = screenshots[selectedIndex]

    return (
        <div className="project-gallery">
            <img
                className="project-gallery-main"
                src={selected.src}
                alt={selected.alt}
                width="1424"
                height="900"
                loading="lazy"
            />

            <div className="project-gallery-thumbs">
                {screenshots.map((screenshot, index) => (
                    <button
                        key={screenshot.src}
                        type="button"
                        className="project-gallery-thumb"
                        aria-pressed={index === selectedIndex}
                        onClick={() => setSelectedIndex(index)}
                    >
                        <img src={screenshot.src} alt="" width="1424" height="900" loading="lazy" />
                        <span>{screenshot.label}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ProjectGallery
