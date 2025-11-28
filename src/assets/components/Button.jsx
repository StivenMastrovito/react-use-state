export default function Button({elem, aggiornaIndex}) {
    return (
        <button onClick={aggiornaIndex}>{elem.title}</button>
    )
}