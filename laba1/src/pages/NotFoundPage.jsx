import { Link } from 'react-router';

export default function NotFoundPage() {
    return (
        <main>
            <h2>Сторінку не знайдено</h2>
            <Link to="/">На головну</Link>
        </main>
    );
}
