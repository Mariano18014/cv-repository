// Renders a list of rich text segments (see src/data/profile.js) as web content.
function RichText({ segments }) {
    return (
        <>
            {segments.map((segment, index) => (
                <RichTextSegment key={index} segment={segment} />
            ))}
        </>
    )
}

function RichTextSegment({ segment }) {
    if (typeof segment === 'string') {
        return segment
    }

    return <strong>{segment.strong}</strong>
}

export default RichText
