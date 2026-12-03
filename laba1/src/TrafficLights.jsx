import Light from './Light.jsx';

const names = { red: 'червоний', yellow: 'жовтий', green: 'зелений' };

export default function TrafficLights({
    currentSignal, orientation, isAutomatic, selectSignal, toggleOrientation, setIsAutomatic, readOnly = false
}) {
    return (
        <div className="flex flex-col items-center gap-5">
            <div className="grid aspect-square w-full max-w-md place-items-center rounded-3xl border border-base-300 bg-base-200 p-4 sm:p-6">
                <div className={`flex items-center justify-center gap-3 rounded-3xl bg-neutral p-4 shadow-xl sm:gap-4 sm:p-5 ${orientation === 'vertical' ? 'flex-col' : 'flex-row'}`}>
                    {['red', 'yellow', 'green'].map(color => (
                        <Light
                            key={color}
                            color={color}
                            active={currentSignal === color}
                            onSelect={selectSignal}
                            disabled={readOnly || isAutomatic}
                        />
                    ))}
                </div>
            </div>
            <p className="text-center font-medium" role="status">
                Активний сигнал: <span className="badge badge-primary">{names[currentSignal]}</span>
            </p>
            {!readOnly && <div className="flex flex-wrap justify-center gap-2">
                <button className="btn btn-primary" type="button" onClick={() => setIsAutomatic(true)} disabled={isAutomatic}>
                    Запустити
                </button>
                <button className="btn btn-error btn-outline" type="button" onClick={() => setIsAutomatic(false)} disabled={!isAutomatic}>
                    Зупинити
                </button>
                <button className="btn btn-outline" type="button" onClick={toggleOrientation}>
                    Змінити орієнтацію
                </button>
            </div>}
            {!readOnly && <p className="text-center text-sm text-base-content/70">
                {isAutomatic ? 'Автоматичний режим працює. Ручне керування недоступне.' : 'Автоматичний режим зупинено.'}
            </p>}
        </div>
    );
}
