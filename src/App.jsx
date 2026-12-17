import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState(null);
  const [patients, setPatients] = useState([]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setError('');
      setHealth(await (await fetch('/api/health')).json());
      const list = await (await fetch('/api/patients')).json();
      setPatients(Array.isArray(list) ? list : []);
    } catch {
      setError('Cannot reach backend');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addPatient = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: fullName, phone: phone || null })
    });
    if (!res.ok) {
      setError((await res.json()).error || 'Failed to add patient');
      return;
    }
    setFullName('');
    setPhone('');
    load();
  };

  return (
    <div style={{ maxWidth: 640, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Hospital Management System</h1>
      <p>
        Backend: <b>{health ? health.status : '...'}</b> | Database:{' '}
        <b>{health ? (health.db ? 'connected' : 'down') : '...'}</b>
      </p>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <h2>Add patient</h2>
      <form onSubmit={addPatient}>
        <input placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />{' '}
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />{' '}
        <button type="submit">Add</button>
      </form>

      <h2>Patients ({patients.length})</h2>
      <ul>
        {patients.map((p) => (
          <li key={p.id}>
            #{p.id} {p.full_name} {p.phone ? `(${p.phone})` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}