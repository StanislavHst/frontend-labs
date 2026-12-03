import { useEffect, useState } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.jsx';

const cycle = ['red', 'yellow', 'green', 'yellow'];

export function TrafficLightsProvider({ children }) {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [counts, setCounts] = useState({ red: 0, yellow: 0, green: 0 });
    const [orientation, setOrientation] = useState(() =>
        Math.random() < 0.5 ? 'vertical' : 'horizontal'
    );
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
        <TrafficLightsContext.Provider value={{
            currentSignal, counts, totalClicks, orientation, isAutomatic,
            selectSignal, toggleOrientation, setIsAutomatic
        }}>
            {children}
        </TrafficLightsContext.Provider>
    );
}
