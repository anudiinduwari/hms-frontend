import { createContext, useContext, useState } from 'react';
import { api } from './api.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [s, setS] = useState(() => JSON.parse(localStorage.getItem('hms') || 'null'));

  const login = async (email, password) => {
    const d = await api('/auth/login', { method: 'POST', body: { email, password } });
    localStorage.setItem('hms', JSON.stringify(d));
    setS(d);
  };
  const logout = () => {
    localStorage.removeItem('hms');
    setS(null);
  };

  return <Ctx.Provider value={{ user: s?.user, access: s?.access || {}, login, logout }}>{children}</Ctx.Provider>;
}