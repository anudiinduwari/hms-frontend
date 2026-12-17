import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import { RES } from './resources.js';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Resource from './pages/Resource.jsx';

const ORDER = ['patients', 'appointments', 'doctors', 'departments', 'medical_records', 'lab_tests', 'medicines', 'invoices', 'employees', 'users'];

export default function App() {
  const { user, access, logout } = useAuth();
  if (!user) return <Login />;
  const nav = ORDER.filter((n) => access[n]?.read);
  return (
    <div className="shell">
      <aside>
        <div className="brand">HMS<span>Hospital</span></div>
        <NavLink to="/" end>Dashboard</NavLink>
        {nav.map((n) => <NavLink key={n} to={`/${n}`}>{RES[n].title}</NavLink>)}
      </aside>
      <main>
        <header>
          <span className="muted">{user.name} · {user.role}</span>
          <button className="btn ghost" onClick={logout}>Log out</button>
        </header>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {nav.map((n) => <Route key={n} path={`/${n}`} element={<Resource key={n} name={n} />} />)}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}