import TrafficLights from '../TrafficLights.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function TrafficLightPage() {
    const lights = useTrafficLights();

    return (
        <main>
            <h2>Керування світлофором</h2>
            <TrafficLights {...lights} />
        </main>
    );
}

