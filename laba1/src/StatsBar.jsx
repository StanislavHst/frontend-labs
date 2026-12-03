export default function StatsBar({ counts, totalClicks, currentSignal }) {
    const names = { red: 'червоний', yellow: 'жовтий', green: 'зелений' };
    return (
        <section className="stats stats-vertical w-full bg-base-100 shadow-sm lg:stats-horizontal" aria-label="Статистика">
            <div className="stat min-w-0">
                <h3 className="stat-title">Червоний</h3>
                <p className="stat-value text-2xl">{counts.red}</p>
            </div>
            <div className="stat min-w-0">
                <h3 className="stat-title">Жовтий</h3>
                <p className="stat-value text-2xl">{counts.yellow}</p>
            </div>
            <div className="stat min-w-0">
                <h3 className="stat-title">Зелений</h3>
                <p className="stat-value text-2xl">{counts.green}</p>
            </div>
            <div className="stat min-w-0">
                <h3 className="stat-title">Усього кліків</h3>
                <p className="stat-value text-2xl">{totalClicks}</p>
            </div>
            <div className="stat min-w-0">
                <h3 className="stat-title">Активний сигнал</h3>
                <p className="stat-value break-words text-xl">{names[currentSignal]}</p>
            </div>
        </section>
    );
}
