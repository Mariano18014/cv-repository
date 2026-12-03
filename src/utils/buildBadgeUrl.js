const SHIELDS_BADGE_BASE_URL = 'https://img.shields.io/badge/'

// Builds the shields.io image URL for a technology badge.
function buildBadgeUrl(technology) {
    const label = encodeBadgeLabel(technology.name)
    const url = `${SHIELDS_BADGE_BASE_URL}${label}-${technology.color}?style=for-the-badge&logo=${technology.logo}&logoColor=${technology.logoColor}`
    return url
}

// shields.io reads "_" as a space and "-" as a separator, so a literal dash must be "--".
function encodeBadgeLabel(name) {
    const withEscapedDashes = name.replaceAll('-', '--')
    const withUnderscores = withEscapedDashes.replaceAll(' ', '_')
    return encodeURIComponent(withUnderscores)
}

export default buildBadgeUrl
