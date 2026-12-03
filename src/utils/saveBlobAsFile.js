// Time the browser gets to start the download before the temporary URL is released.
const RELEASE_URL_DELAY_MS = 1000

// Saves an in-memory file (Blob) to the user's computer with the given file name.
function saveBlobAsFile(blob, fileName) {
    const blobUrl = URL.createObjectURL(blob)
    clickDownloadLink(blobUrl, fileName)
    releaseBlobUrlLater(blobUrl)
}

// Some browsers only download from links that are part of the page, so it is added and removed.
function clickDownloadLink(url, fileName) {
    const downloadLink = document.createElement('a')
    downloadLink.href = url
    downloadLink.download = fileName

    document.body.appendChild(downloadLink)
    downloadLink.click()
    downloadLink.remove()
}

// Releasing the URL right away can cancel the download in some browsers.
function releaseBlobUrlLater(url) {
    setTimeout(() => {
        URL.revokeObjectURL(url)
    }, RELEASE_URL_DELAY_MS)
}

export default saveBlobAsFile
