import { Link } from 'react-router';

export default function NotFoundPage() {
    return (
        <section className="card mx-auto mt-8 max-w-2xl bg-base-100 shadow-sm">
            <div className="card-body">
                <h2 className="card-title">Сторінку не знайдено</h2>
                <Link className="link link-primary" to="/">На головну</Link>
            </div>
        </section>
    );
}
