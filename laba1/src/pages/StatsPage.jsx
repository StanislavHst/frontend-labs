import StatsBar from '../StatsBar.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function StatsPage() {
    const { counts, totalClicks, currentSignal, orientation, isAutomatic } = useTrafficLights();

    return (
        <main>
            <h2>Статистика</h2>
            <StatsBar counts={counts} totalClicks={totalClicks} currentSignal={currentSignal} />
            <p>Орієнтація: {orientation === 'vertical' ? 'вертикальна' : 'горизонтальна'}</p>
            <p>Режим: {isAutomatic ? 'автоматичний' : 'ручний'}</p>
        </main>
    );
}

