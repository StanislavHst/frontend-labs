import { Link } from 'react-router';

export default function HomePage() {
    return (
        <section className="card mx-auto mt-8 max-w-2xl bg-base-100 shadow-sm">
            <div className="card-body">
                <h2 className="card-title text-2xl">Головна</h2>
                <p>Керуйте світлофором і переглядайте спільну статистику.</p>
                <Link className="btn btn-primary mt-2 w-fit" to="/traffic-light">Відкрити світлофор</Link>
            </div>
        </section>
    );
}
