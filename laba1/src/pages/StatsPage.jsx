import StatsBar from '../StatsBar.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function StatsPage() {
    const { counts, totalClicks, currentSignal, orientation, isAutomatic, serverTrafficLights, loadStatus } = useTrafficLights();
    const savedSignal = serverTrafficLights.find(item => item.id === 'main')?.currentSignal;

    return (
        <main>
            <h2>Статистика</h2>
            <StatsBar counts={counts} totalClicks={totalClicks} currentSignal={currentSignal} />
            <p>Орієнтація: {orientation === 'vertical' ? 'вертикальна' : 'горизонтальна'}</p>
            <p>Режим: {isAutomatic ? 'автоматичний' : 'ручний'}</p>
            <p>Збережено на сервері: {loadStatus === 'success' ? savedSignal : 'дані ще не завантажені'}</p>
        </main>
    );
}

