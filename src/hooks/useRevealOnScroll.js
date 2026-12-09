import { useEffect } from 'react'

// Elements marked with data-reveal fade in the first time they enter the screen (see Reveal.css).
const REVEAL_SELECTOR = '[data-reveal]'

// Starts the animation a bit before the element is fully on screen (10% above the bottom edge),
// so it is already moving when the eye gets there.
const REVEAL_MARGIN = '0px 0px -10% 0px'

// Watches every data-reveal element and marks it as revealed (data-revealed) once it is seen.
// Each element is revealed only once: after that it stops being watched, so it never hides again.
function useRevealOnScroll() {
    useEffect(() => {
        const revealElements = document.querySelectorAll(REVEAL_SELECTOR)
        const observer = createRevealObserver(revealElements)

        for (const revealElement of revealElements) {
            observer.observe(revealElement)
        }

        return () => {
            observer.disconnect()
        }
    }, [])
}

function createRevealObserver(revealElements) {
    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    markAsRevealed(entry.target, observer)
                }
            }

            revealPassedElements(revealElements, observer)
        },
        { rootMargin: REVEAL_MARGIN }
    )

    return observer
}

// A very fast scroll (or a navbar jump) can carry an element past the screen without the observer
// ever seeing it on screen. Any element whose top is already above the bottom of the screen has been
// reached, so it is revealed too; otherwise it would stay invisible above until scrolling back up.
function revealPassedElements(revealElements, observer) {
    for (const revealElement of revealElements) {
        if (revealElement.dataset.revealed) {
            continue
        }

        if (checkIsReached(revealElement)) {
            markAsRevealed(revealElement, observer)
        }
    }
}

function checkIsReached(element) {
    return element.getBoundingClientRect().top < window.innerHeight
}

// A data attribute instead of a class: React does not manage it, so a re-render never removes it.
function markAsRevealed(element, observer) {
    element.dataset.revealed = 'true'
    observer.unobserve(element)
}

export default useRevealOnScroll
