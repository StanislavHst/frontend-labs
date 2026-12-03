export default function F1TrafficLight({ signal }) {
    const isStart = signal === 'start';

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex gap-2 rounded-2xl bg-neutral p-4 shadow-lg sm:gap-3">
                {[1, 2, 3, 4, 5].map(number => (
                    <span
                        key={number}
                        className={`size-9 rounded-full border-2 border-white/20 sm:size-12 ${isStart ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-red-500 shadow-lg shadow-red-500/50'}`}
                        aria-hidden="true"
                    />
                ))}
            </div>
            <p className="text-lg font-semibold" role="status">
                Світлофор F1: {isStart ? 'Старт' : 'Стоп'}
            </p>
        </div>
    );
}
