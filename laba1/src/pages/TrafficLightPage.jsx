import TrafficLights from '../TrafficLights.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function TrafficLightPage() {
    const lights = useTrafficLights();

    return (
        <main className="page traffic-page">
            <p className="eyebrow">ІНТЕРАКТИВНИЙ РЕЖИМ</p>
            <h2>Керування світлофором</h2>
            <p className="page-hint">Натисни на лампу або запусти автоматичну зміну сигналів.</p>
            <TrafficLights {...lights} />
        </main>
    );
}

