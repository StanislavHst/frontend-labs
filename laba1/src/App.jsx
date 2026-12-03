import { Route, Routes } from 'react-router';
import AppLayout from './layout/AppLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import TrafficLightPage from './pages/TrafficLightPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ControlPage from './pages/ControlPage.jsx';
import RequireAuth from './auth/RequireAuth.jsx';

export default function App() {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/traffic-light" element={<TrafficLightPage />} />
                <Route path="/stats" element={<StatsPage />} />
                <Route element={<RequireAuth />}>
                    <Route path="/control" element={<ControlPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}
