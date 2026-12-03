import TrafficLights from '../TrafficLights.jsx';
import F1TrafficLight from '../F1TrafficLight.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';

export default function F1TrafficLightPage() {
    const lights = useTrafficLights();

    return (
        <div className="grid gap-5 lg:grid-cols-2">
            <section className="card min-w-0 bg-base-100 shadow-sm">
                <div className="card-body items-center">
                    <h1 className="card-title text-2xl">Автомобільний світлофор</h1>
                    <TrafficLights {...lights} readOnly />
                </div>
            </section>
            <section className="card min-w-0 bg-base-100 shadow-sm">
                <div className="card-body items-center justify-center gap-5">
                    <h2 className="card-title text-2xl">Світлофор F1</h2>
                    <F1TrafficLight signal={lights.currentF1Signal} />
                    <button
                        className="btn btn-primary"
                        type="button"
                        onClick={lights.toggleF1Signal}
                        disabled={lights.f1Blocked}
                    >
                        Змінити сигнал F1
                    </button>
                    {lights.f1Blocked && (
                        <p className="text-center text-sm text-base-content/70">
                            Не можна змінювати F1, коли автомобільний світлофор зелений.
                        </p>
                    )}
                    <p className="text-center text-sm text-base-content/70">
                        Сигнал F1 також змінюється автоматично кожні 10 секунд.
                    </p>
                </div>
            </section>
        </div>
    );
}
