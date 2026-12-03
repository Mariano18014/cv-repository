import { useEffect, useState } from 'react'

// A section counts as "active" while it crosses a horizontal band of the screen:
// from 80px below the top (just under the fixed navbar) down to 45% of the screen height.
// Only one section fits in that band at a time, so the highlighted link does not jump around.
const ACTIVE_BAND_MARGIN = '-80px 0px -55% 0px'

// Watches the given sections while scrolling and returns the id of the one being read.
function useActiveSection(sectionIds) {
    const [activeSectionId, setActiveSectionId] = useState(null)

    useEffect(() => {
        const sectionElements = findSectionElements(sectionIds)
        const observer = createSectionObserver(setActiveSectionId)

        for (const sectionElement of sectionElements) {
            observer.observe(sectionElement)
        }

        return () => {
            observer.disconnect()
        }
    }, [sectionIds])

    return activeSectionId
}

function findSectionElements(sectionIds) {
    const sectionElements = []

    for (const sectionId of sectionIds) {
        const sectionElement = document.getElementById(sectionId)

        if (sectionElement === null) {
            console.warn(`Navbar link points to a missing section: #${sectionId}`)
            continue
        }

        sectionElements.push(sectionElement)
    }

    return sectionElements
}

function createSectionObserver(onSectionEnter) {
    const observer = new IntersectionObserver(
        (entries) => {
            const enteredSectionId = findEnteredSectionId(entries)

            if (enteredSectionId !== null) {
                onSectionEnter(enteredSectionId)
            }
        },
        { rootMargin: ACTIVE_BAND_MARGIN }
    )

    return observer
}

// The observer only reports sections whose state changed. Returns the id of the last
// section that entered the band, or null if this update only reports sections leaving it.
function findEnteredSectionId(entries) {
    let enteredSectionId = null

    for (const entry of entries) {
        if (entry.isIntersecting) {
            enteredSectionId = entry.target.id
        }
    }

    return enteredSectionId
}

export default useActiveSection
