import { NavLink, Outlet } from 'react-router';

export default function AppLayout() {
    return (
        <>
            <header>
                <h1>Світлофор</h1>
                <nav>
                    <NavLink to="/">Головна</NavLink>{' | '}
                    <NavLink to="/traffic-light">Керування</NavLink>{' | '}
                    <NavLink to="/stats">Статистика</NavLink>
                </nav>
            </header>
            <Outlet />
        </>
    );
}
