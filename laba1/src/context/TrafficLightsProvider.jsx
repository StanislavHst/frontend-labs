import { useCallback, useEffect, useState } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.jsx';
import { listTrafficLights, updateTrafficLightState } from '../api/trafficLightsApi.js';

const cycle = ['red', 'yellow', 'green', 'yellow'];

export function TrafficLightsProvider({ children }) {
    const [phaseIndex, setPhaseIndex] = useState(0);
    const [counts, setCounts] = useState({ red: 0, yellow: 0, green: 0 });
    const [orientation, setOrientation] = useState(() =>
        Math.random() < 0.5 ? 'vertical' : 'horizontal'
    );
    const [isAutomatic, setIsAutomatic] = useState(false);
    const [serverTrafficLights, setServerTrafficLights] = useState([]);
    const [loadStatus, setLoadStatus] = useState('loading');
    const [loadError, setLoadError] = useState('');
    const [saveStatus, setSaveStatus] = useState('idle');
    const [saveError, setSaveError] = useState('');
    const currentSignal = cycle[phaseIndex];
    const totalClicks = counts.red + counts.yellow + counts.green;

    const reloadTrafficLights = useCallback(async () => {
        setLoadStatus('loading');
        setLoadError('');
        try {
            const records = await listTrafficLights();
            const main = records.find(record => record.id === 'main');
            if (!main || !cycle.includes(main.currentSignal)) {
                throw new Error('Запис main або його сигнал не знайдено.');
            }
            setServerTrafficLights(records);
            setPhaseIndex(cycle.indexOf(main.currentSignal));
            setLoadStatus('success');
        } catch (error) {
            setLoadError(error.message);
            setLoadStatus('error');
        }
    }, []);

    const saveCurrentSignal = useCallback(async () => {
        setSaveStatus('loading');
        setSaveError('');
        try {
            const savedRecord = await updateTrafficLightState('main', currentSignal);
            setServerTrafficLights(records => records.map(record =>
                record.id === savedRecord.id ? savedRecord : record
            ));
            setSaveStatus('success');
        } catch (error) {
            setSaveError(error.message);
            setSaveStatus('error');
        }
    }, [currentSignal]);

    useEffect(() => {
        const requestId = setTimeout(reloadTrafficLights, 0);
        return () => clearTimeout(requestId);
    }, [reloadTrafficLights]);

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
            selectSignal, toggleOrientation, setIsAutomatic,
            serverTrafficLights, loadStatus, loadError, reloadTrafficLights,
            saveStatus, saveError, saveCurrentSignal
        }}>
            {children}
        </TrafficLightsContext.Provider>
    );
}
