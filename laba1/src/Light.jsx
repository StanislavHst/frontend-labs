const styles = {
    red: { active: 'bg-red-500 shadow-red-500/50', inactive: 'bg-red-950/40' },
    yellow: { active: 'bg-yellow-400 shadow-yellow-400/50', inactive: 'bg-yellow-950/40' },
    green: { active: 'bg-green-500 shadow-green-500/50', inactive: 'bg-green-950/40' },
};
const names = { red: 'червоний', yellow: 'жовтий', green: 'зелений' };

export default function Light({ color, active, onSelect, disabled }) {
    return (
        <button
            type="button"
            className={`h-14 w-14 rounded-full border-4 border-base-300 transition sm:h-16 sm:w-16 ${active ? `${styles[color].active} shadow-lg` : styles[color].inactive}`}
            aria-label={`Увімкнути сигнал: ${names[color]}`}
            aria-pressed={active}
            disabled={disabled}
            onClick={() => onSelect(color)}
        >
            <span className="sr-only">{names[color]}</span>
        </button>
    );
}
