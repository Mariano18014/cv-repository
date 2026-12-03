import '../styles/Navbar.css'
import navigationLinks from '../data/navigationLinks'
import useActiveSection from '../hooks/useActiveSection'
import buildSectionIds from '../utils/buildSectionIds'

// Built once, outside the component, so the hook receives the same array on every render
// and does not recreate its observer.
const SECTION_IDS = buildSectionIds(navigationLinks)

function Navbar () {
    const activeSectionId = useActiveSection(SECTION_IDS)

    return (
        <nav>
            {navigationLinks.map((link) => (
                <NavbarLink
                    key={link.sectionId}
                    link={link}
                    isActive={link.sectionId === activeSectionId}
                />
            ))}
        </nav>
    )
}

// aria-current tells screen readers which section is currently being read.
function NavbarLink({ link, isActive }) {
    return (
        <a
            href={`#${link.sectionId}`}
            className={isActive ? 'is-active' : undefined}
            aria-current={isActive ? 'location' : undefined}
        >
            {link.label}
        </a>
    )
}

export default Navbar
