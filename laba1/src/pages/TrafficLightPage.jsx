import TrafficLights from '../TrafficLights.jsx';
import { useTrafficLights } from '../context/useTrafficLights.jsx';
import { Link } from 'react-router';

export default function TrafficLightPage({ canControl = false }) {
    const lights = useTrafficLights();

    return (
        <div className={canControl ? 'grid gap-5 lg:grid-cols-2' : 'mx-auto grid max-w-xl gap-5'}>
            <section className="card min-w-0 bg-base-100 shadow-sm">
                <div className="card-body items-center">
                    <h1 className="card-title text-2xl">{canControl ? 'Керування світлофором' : 'Світлофор'}</h1>
                    {canControl && <p className="text-center text-base-content/70">Натисни на лампу або запусти автоматичну зміну сигналів.</p>}
                    <TrafficLights {...lights} readOnly={!canControl} />
                    {!canControl && <Link className="btn btn-primary" to="/control">Перейти до керування</Link>}
                </div>
            </section>
            <section className="card min-w-0 bg-base-100 shadow-sm">
                <div className="card-body gap-4">
                    <h2 className="card-title">{canControl ? 'Збереження' : 'Дані сервера'}</h2>
                    {lights.loadStatus === 'loading' && (
                        <div className="alert alert-info" role="status">
                            <span className="loading loading-spinner loading-sm" aria-hidden="true" />
                            <span>Завантаження даних світлофора…</span>
                        </div>
                    )}
                    {lights.loadStatus === 'error' && (
                        <div className="alert alert-error" role="alert">
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold">Не вдалося завантажити збережений стан.</p>
                                <p className="break-words text-sm">{lights.loadError}</p>
                            </div>
                            <button className="btn btn-sm" type="button" onClick={lights.reloadTrafficLights}>
                                Повторити
                            </button>
                        </div>
                    )}
                    {!canControl && lights.loadStatus === 'success' && (
                        <p>Збережений сигнал: {lights.serverTrafficLights.find(item => item.id === 'main')?.currentSignal}.</p>
                    )}
                    {canControl && <div>
                        <button
                            className="btn btn-outline"
                            type="button"
                            onClick={lights.saveCurrentSignal}
                            disabled={lights.saveStatus === 'loading' || lights.loadStatus !== 'success'}
                            aria-busy={lights.saveStatus === 'loading'}
                        >
                            {lights.saveStatus === 'loading' ? 'Збереження…' : 'Зберегти поточний сигнал'}
                        </button>
                        {lights.loadStatus !== 'success' && (
                            <p className="mt-2 text-sm text-base-content/70">
                                Збереження доступне після завантаження даних.
                            </p>
                        )}
                        {lights.saveStatus === 'success' && (
                            <div className="alert alert-success mt-3" role="status">
                                <span>На сервері збережено: {lights.serverTrafficLights.find(item => item.id === 'main')?.currentSignal}.</span>
                            </div>
                        )}
                        {lights.saveStatus === 'error' && (
                            <div className="alert alert-error mt-3" role="alert">
                                Збереження не підтверджено: {lights.saveError}
                            </div>
                        )}
                    </div>}
                </div>
            </section>
        </div>
    );
}

