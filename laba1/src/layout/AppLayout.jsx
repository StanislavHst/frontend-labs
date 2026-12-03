import { NavLink, Outlet } from 'react-router';

export default function AppLayout() {
    return (
        <div className="min-h-dvh bg-base-200 text-base-content">
            <header className="border-b border-base-300 bg-base-100">
                <div className="navbar mx-auto flex max-w-5xl flex-wrap gap-3 px-4">
                    <NavLink to="/" className="flex-1 text-lg font-bold">Світлофор</NavLink>
                    <nav className="flex flex-wrap gap-1" aria-label="Основна навігація">
                        <NavLink to="/traffic-light" className={({ isActive }) => `btn btn-sm btn-ghost ${isActive ? 'btn-active' : ''}`}>
                            Керування
                        </NavLink>
                        <NavLink to="/stats" className={({ isActive }) => `btn btn-sm btn-ghost ${isActive ? 'btn-active' : ''}`}>
                            Статистика
                        </NavLink>
                    </nav>
                </div>
            </header>
            <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
                <Outlet />
            </main>
        </div>
    );
}
