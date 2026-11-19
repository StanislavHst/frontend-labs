import { useEffect, useState } from 'react';
import Light from './Light.jsx';
import StatsBar from './StatsBar.jsx';

const cycle = ['red', 'yellow', 'green', 'yellow'];

export default function TrafficLights({ orientation: initialOrientation }) {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [counts, setCounts] = useState({ red: 0, yellow: 0, green: 0 });
    const [orientation, setOrientation] = useState(initialOrientation);
    const [isAutomatic, setIsAutomatic] = useState(false);
    const currentSignal = cycle[phaseIndex];
    const totalClicks = counts.red + counts.yellow + counts.green;

    useEffect(() => {
        if (!isAutomatic) return;

        const timerId = setInterval(() => {
            setPhaseIndex(previous => (previous + 1) % cycle.length);
        }, 2000);

        return () => clearInterval(timerId);
    }, [isAutomatic]);

    function selectSignal(color) {
        setPhaseIndex(cycle.indexOf(color));
        setCounts(previous => ({ ...previous, [color]: previous[color] + 1 }));
    }

    function toggleOrientation() {
        setOrientation(previous => previous === 'vertical' ? 'horizontal' : 'vertical');
    }

    return (
        <main>
            <div className={`traffic-lights ${orientation}`}>
                {['red', 'yellow', 'green'].map(color => (
                    <Light
                        key={color}
                        color={color}
                        active={currentSignal === color}
                        onSelect={selectSignal}
                        disabled={isAutomatic}
                    />
                ))}
            </div>
            <StatsBar counts={counts} totalClicks={totalClicks} currentSignal={currentSignal} />
            <button type="button" onClick={() => setIsAutomatic(true)} disabled={isAutomatic}>
                Запустити
            </button>
            <button type="button" onClick={() => setIsAutomatic(false)} disabled={!isAutomatic}>
                Зупинити
            </button>
            <button type="button" onClick={toggleOrientation}>
                Орієнтація: {orientation === 'vertical' ? 'вертикальна' : 'горизонтальна'}
            </button>
        </main>
    );
}
