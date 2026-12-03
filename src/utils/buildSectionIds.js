// Builds the list of section ids the navbar links point to.
function buildSectionIds(navigationLinks) {
    const sectionIds = []

    for (const link of navigationLinks) {
        sectionIds.push(link.sectionId)
    }

    return sectionIds
}

export default buildSectionIds
