// Button that opens and closes the navbar links on small screens (hidden on desktop by CSS).
// aria-expanded and aria-controls tell screen readers whether the menu is open and which element it controls.
// ref: lets the navbar move keyboard focus back to this button (React 19 passes ref as a prop).
function NavbarMenuButton({ ref, isOpen, menuId, onClick }) {
    return (
        <button
            ref={ref}
            type="button"
            className="navbar-menu-button"
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={onClick}
        >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
    )
}

function MenuIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
    )
}

function CloseIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
        </svg>
    )
}

export default NavbarMenuButton
