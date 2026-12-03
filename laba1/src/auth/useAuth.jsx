import { useContext } from 'react';
import { AuthContext } from './AuthContext.jsx';

export function useAuth() {
    const auth = useContext(AuthContext);
    if (auth === null) throw new Error('useAuth має бути всередині AuthProvider');
    return auth;
}
