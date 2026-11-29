import { Link } from 'react-router';

export default function HomePage() {
    return (
        <main>
            <h2>Головна</h2>
            <p>Керуйте світлофором і переглядайте спільну статистику.</p>
            <Link to="/traffic-light">Відкрити світлофор</Link>
        </main>
    );
}
