// Gets the plain names of a tech stack category (see src/data/technologyCategories.js).
// "badge" categories store objects with a "name"; "text" categories already store plain strings.
function getTechnologyNames(category) {
    if (category.type === 'badge') {
        const badgeNames = findBadgeNames(category.items)
        return badgeNames
    }

    return category.items
}

function findBadgeNames(badges) {
    const names = []

    for (const badge of badges) {
        names.push(badge.name)
    }

    return names
}

export default getTechnologyNames
