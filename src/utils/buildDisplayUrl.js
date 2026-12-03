// Builds a short, readable version of a URL for printed text:
// "https://www.linkedin.com/in/mariano-hasan" -> "linkedin.com/in/mariano-hasan"
function buildDisplayUrl(url) {
    const withoutProtocol = removeProtocol(url)
    const withoutWww = removeWwwPrefix(withoutProtocol)
    return withoutWww
}

function removeProtocol(url) {
    if (url.startsWith('https://')) {
        return url.slice('https://'.length)
    }

    if (url.startsWith('http://')) {
        return url.slice('http://'.length)
    }

    return url
}

function removeWwwPrefix(url) {
    if (url.startsWith('www.')) {
        return url.slice('www.'.length)
    }

    return url
}

export default buildDisplayUrl
