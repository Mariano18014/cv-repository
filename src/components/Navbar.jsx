import { useRef, useState } from 'react'
import '../styles/Navbar.css'
import navigationLinks from '../data/navigationLinks'
import useActiveSection from '../hooks/useActiveSection'
import useCloseOnEscape from '../hooks/useCloseOnEscape'
import buildSectionIds from '../utils/buildSectionIds'
import NavbarMenuButton from './NavbarMenuButton'

// Built once, outside the component, so the hook receives the same array on every render
// and does not recreate its observer.
const SECTION_IDS = buildSectionIds(navigationLinks)

const MENU_ID = 'navbar-links'

function Navbar () {
    const activeSectionId = useActiveSection(SECTION_IDS)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuButtonRef = useRef(null)

    useCloseOnEscape(isMenuOpen, handleEscape)

    function handleMenuButtonClick() {
        setIsMenuOpen(!isMenuOpen)
    }

    // On small screens, choosing a section closes the menu so the section is visible.
    function handleLinkClick() {
        setIsMenuOpen(false)
    }

    // Escape closes the open menu and puts keyboard focus back on the button that opened it,
    // so keyboard users do not lose their place (the focused link disappears with the panel).
    function handleEscape() {
        setIsMenuOpen(false)
        menuButtonRef.current.focus()
    }

    return (
        <nav className={isMenuOpen ? 'is-menu-open' : undefined}>
            <NavbarMenuButton
                ref={menuButtonRef}
                isOpen={isMenuOpen}
                menuId={MENU_ID}
                onClick={handleMenuButtonClick}
            />

            <div id={MENU_ID} className="navbar-links">
                {navigationLinks.map((link) => (
                    <NavbarLink
                        key={link.sectionId}
                        link={link}
                        isActive={link.sectionId === activeSectionId}
                        onClick={handleLinkClick}
                    />
                ))}
            </div>
        </nav>
    )
}

// aria-current tells screen readers which section is currently being read.
function NavbarLink({ link, isActive, onClick }) {
    return (
        <a
            href={`#${link.sectionId}`}
            className={isActive ? 'is-active' : undefined}
            aria-current={isActive ? 'location' : undefined}
            onClick={onClick}
        >
            {link.label}
        </a>
    )
}

export default Navbar
