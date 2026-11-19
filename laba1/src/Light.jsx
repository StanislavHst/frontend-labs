export default function Light({ color, active, onSelect, disabled }) {
    return (
        <button
            type="button"
            className={`light ${active ? 'active' : ''}`}
            style={{ backgroundColor: color }}
            aria-label={color}
            aria-pressed={active}
            disabled={disabled}
            onClick={() => onSelect(color)}
        />
    );
}
