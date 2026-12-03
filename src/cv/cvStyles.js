import { StyleSheet } from '@react-pdf/renderer'

// Helvetica is one of the standard PDF fonts: no font file to download,
// and it supports Spanish characters (á, é, ñ, ¿).
const ACCENT_COLOR = '#15803d'
const TEXT_COLOR = '#1f2937'
const MUTED_COLOR = '#6b7280'
const BORDER_COLOR = '#d1d5db'

const cvStyles = StyleSheet.create({
    page: {
        paddingTop: 30,
        paddingBottom: 30,
        paddingHorizontal: 42,
        fontFamily: 'Helvetica',
        fontSize: 9.5,
        lineHeight: 1.35,
        color: TEXT_COLOR,
    },

    header: {
        marginBottom: 6,
    },
    name: {
        fontFamily: 'Helvetica-Bold',
        fontSize: 24,
        lineHeight: 1.2,
    },
    title: {
        marginTop: 2,
        fontSize: 12,
        color: ACCENT_COLOR,
    },
    contactRow: {
        marginTop: 8,
        flexDirection: 'row',
        flexWrap: 'wrap',
        fontSize: 9,
        color: MUTED_COLOR,
    },
    contactItem: {
        flexDirection: 'row',
    },
    contactLink: {
        color: MUTED_COLOR,
        textDecoration: 'none',
    },
    contactSeparator: {
        marginHorizontal: 6,
    },

    section: {
        marginTop: 11,
    },
    sectionTitle: {
        marginBottom: 6,
        paddingBottom: 3,
        borderBottomWidth: 1,
        borderBottomColor: BORDER_COLOR,
        fontFamily: 'Helvetica-Bold',
        fontSize: 11,
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: ACCENT_COLOR,
    },

    paragraph: {
        marginBottom: 3,
    },
    strong: {
        fontFamily: 'Helvetica-Bold',
    },

    entry: {
        marginBottom: 6,
    },
    educationEntry: {
        marginBottom: 3,
    },
    entryTitle: {
        fontFamily: 'Helvetica-Bold',
        fontSize: 10.5,
    },
    entryDetails: {
        marginBottom: 3,
        fontSize: 9,
        color: MUTED_COLOR,
    },

    bulletRow: {
        flexDirection: 'row',
        marginBottom: 1,
    },
    bullet: {
        width: 10,
        color: ACCENT_COLOR,
    },
    bulletText: {
        flex: 1,
    },

    skillRow: {
        flexDirection: 'row',
        marginBottom: 2,
    },
    skillCategory: {
        width: 120,
        fontFamily: 'Helvetica-Bold',
    },
    skillList: {
        flex: 1,
    },
})

export default cvStyles
