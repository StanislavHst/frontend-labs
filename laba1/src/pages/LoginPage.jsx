import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../auth/useAuth.jsx';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        setError('');
        if (!login({ username, password })) {
            setError('Неправильне ім’я користувача або пароль.');
            return;
        }
        navigate(location.state?.from?.pathname ?? '/control', { replace: true });
    }

    return (
        <form className="card mx-auto max-w-md bg-base-100 shadow-sm" onSubmit={handleSubmit}>
            <div className="card-body gap-4">
                <h1 className="card-title text-2xl">Вхід</h1>
                <label className="fieldset">
                    <span className="label">Ім’я користувача</span>
                    <input className="input w-full" value={username} onChange={event => setUsername(event.target.value)} autoComplete="username" required />
                </label>
                <label className="fieldset">
                    <span className="label">Пароль</span>
                    <input className="input w-full" type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required />
                </label>
                {error && <div className="alert alert-error" role="alert">{error}</div>}
                <button className="btn btn-primary" type="submit">Увійти</button>
                <p className="text-sm text-base-content/70">Навчальний вхід: student / traffic</p>
            </div>
        </form>
    );
}
