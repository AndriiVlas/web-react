export default function Toggle({ pressed, onToggle, onLabel='Compact ON', offLabel='Compact OFF'}) {
    return (
        <div className="toggle p-1">
            <span className="flex items-center text-lg">{pressed ? onLabel : offLabel}</span>
            <button
                type="button"
                className="toggle__btn text-lg"
                onClick={() => onToggle(!pressed)}
            >Перемкнути</button>
        </div>
    )
}