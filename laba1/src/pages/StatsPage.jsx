import StatsBar from '../StatsBar.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function StatsPage() {
    const { counts, totalClicks, currentSignal, orientation, isAutomatic, serverTrafficLights, loadStatus } = useTrafficLights();
    const savedSignal = serverTrafficLights.find(item => item.id === 'main')?.currentSignal;
    const signalNames = { red: 'червоний', yellow: 'жовтий', green: 'зелений' };

    return (
        <section className="card bg-base-100 shadow-sm">
            <div className="card-body min-w-0">
                <h1 className="card-title text-2xl">Статистика</h1>
                <StatsBar counts={counts} totalClicks={totalClicks} currentSignal={currentSignal} />
                <div className="flex flex-wrap gap-2">
                    <span className="badge badge-outline">Орієнтація: {orientation === 'vertical' ? 'вертикальна' : 'горизонтальна'}</span>
                    <span className="badge badge-outline">Режим: {isAutomatic ? 'автоматичний' : 'ручний'}</span>
                    <span className="badge badge-outline">Сервер: {loadStatus === 'success' ? signalNames[savedSignal] : 'дані ще не завантажені'}</span>
                </div>
            </div>
        </section>
    );
}

