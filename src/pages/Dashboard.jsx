import { useEffect, useState } from 'react';
import { api } from '../api.js';

const rs = (n) => `Rs. ${Number(n || 0).toLocaleString()}`;

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { api('/dashboard').then(setD).catch((e) => setErr(e.message)); }, []);
  if (err) return <div className="error">{err}</div>;
  if (!d) return <p className="muted">Loading...</p>;
  const s = d.stats;
  const cards = [
    ['Patients', s.patients], ["Today's appointments", s.today_appointments], ['Paid revenue', rs(s.revenue)],
    ['Outstanding', rs(s.outstanding)], ['Lab requests open', s.pending_lab], ['Pharmacy alerts', s.pharmacy_alerts]
  ];
  return (
    <>
      <h2>Overview</h2>
      <div className="stats">
        {cards.map(([l, v]) => (
          <div className="card stat" key={l}><div className="muted">{l}</div><div className="num">{v}</div></div>
        ))}
      </div>
      <div className="two">
        <div className="card pad">
          <h3>Revenue by category</h3>
          {d.revenue.length ? d.revenue.map((r) => <div className="line" key={r.category}><span>{r.category}</span><b>{rs(r.total)}</b></div>) : <p className="muted">No paid invoices yet</p>}
        </div>
        <div className="card pad">
          <h3>Appointments by status</h3>
          {d.appointments.length ? d.appointments.map((r) => <div className="line" key={r.status}><span className={`pill ${r.status}`}>{r.status}</span><b>{r.count}</b></div>) : <p className="muted">No appointments yet</p>}
        </div>
      </div>
    </>
  );
}