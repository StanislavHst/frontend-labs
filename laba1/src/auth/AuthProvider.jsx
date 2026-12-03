import { useState } from 'react';
import { AuthContext } from './AuthContext.jsx';

const testUser = { id: 'student', username: 'student', password: 'traffic', name: 'Student' };

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const isAuthenticated = user !== null;

    function login({ username, password }) {
        if (username !== testUser.username || password !== testUser.password) return false;
        setUser({ id: testUser.id, name: testUser.name });
        return true;
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
