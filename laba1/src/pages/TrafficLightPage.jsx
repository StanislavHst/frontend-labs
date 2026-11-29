import TrafficLights from '../TrafficLights.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function TrafficLightPage() {
    const lights = useTrafficLights();

    return (
        <main className="page traffic-page">
            <p className="eyebrow">ІНТЕРАКТИВНИЙ РЕЖИМ</p>
            <h2>Керування світлофором</h2>
            <p className="page-hint">Натисни на лампу або запусти автоматичну зміну сигналів.</p>
            {lights.loadStatus === 'loading' && <p>Завантаження даних світлофора…</p>}
            {lights.loadStatus === 'error' && (
                <div className="request-message error">
                    <p>Не вдалося завантажити збережений стан: {lights.loadError}</p>
                    <button type="button" onClick={lights.reloadTrafficLights}>Повторити</button>
                </div>
            )}
            <TrafficLights {...lights} />
            <section className="save-panel">
                <button
                    type="button"
                    onClick={lights.saveCurrentSignal}
                    disabled={lights.saveStatus === 'loading' || lights.loadStatus !== 'success'}
                >
                    {lights.saveStatus === 'loading' ? 'Збереження…' : 'Зберегти поточний сигнал'}
                </button>
                {lights.saveStatus === 'success' && (
                    <p className="request-message success">
                        Сервер зберіг сигнал: {lights.serverTrafficLights.find(item => item.id === 'main')?.currentSignal}.
                    </p>
                )}
                {lights.saveStatus === 'error' && (
                    <p className="request-message error">Збереження не підтверджено: {lights.saveError}</p>
                )}
            </section>
        </main>
    );
}

