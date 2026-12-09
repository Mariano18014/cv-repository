// Gets the plain names of a tech stack category (see src/data/technologyCategories.js).
// "icon" categories store objects with a "name"; "text" categories already store plain strings.
function getTechnologyNames(category) {
    if (category.type === 'icon') {
        const itemNames = findItemNames(category.items)
        return itemNames
    }

    return category.items
}

function findItemNames(items) {
    const names = []

    for (const item of items) {
        names.push(item.name)
    }

    return names
}

export default getTechnologyNames
