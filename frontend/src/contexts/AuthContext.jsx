import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { login as loginRequest, logout as logoutRequest } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('clinicToken') || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setUser({ email: localStorage.getItem('clinicEmail') || 'user@clinic.com' });
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    const response = await loginRequest(email, password);
    localStorage.setItem('clinicToken', response.access_token);
    localStorage.setItem('clinicEmail', email);
    setToken(response.access_token);
    setUser({ email });
    return response;
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } catch {
      // Ignore logout errors and clear local state
    }
    localStorage.removeItem('clinicToken');
    localStorage.removeItem('clinicEmail');
    setToken('');
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, loading, login, logout }), [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
