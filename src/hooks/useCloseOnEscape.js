import { useEffect } from 'react'

// While isOpen is true, pressing Escape calls onClose (for menus, panels and dialogs).
// The key listener exists only while open, so Escape does nothing the rest of the time.
function useCloseOnEscape(isOpen, onClose) {
    useEffect(() => {
        if (!isOpen) {
            return
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onClose()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])
}

export default useCloseOnEscape
