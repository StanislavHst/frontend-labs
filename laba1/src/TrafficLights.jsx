import Light from './Light.jsx';

export default function TrafficLights({
    currentSignal, orientation, isAutomatic, selectSignal, toggleOrientation, setIsAutomatic
}) {
    return (
        <>
            <div className={`traffic-lights ${orientation}`}>
                {['red', 'yellow', 'green'].map(color => (
                    <Light
                        key={color}
                        color={color}
                        active={currentSignal === color}
                        onSelect={selectSignal}
                        disabled={isAutomatic}
                    />
                ))}
            </div>
            <button type="button" onClick={() => setIsAutomatic(true)} disabled={isAutomatic}>
                Запустити
            </button>
            <button type="button" onClick={() => setIsAutomatic(false)} disabled={!isAutomatic}>
                Зупинити
            </button>
            <button type="button" onClick={toggleOrientation}>
                Змінити орієнтацію
            </button>
        </>
    );
}
