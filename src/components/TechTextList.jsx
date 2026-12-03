function TechTextList({ items }) {
    return (
        <ul className="text-list">
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    )
}

export default TechTextList
