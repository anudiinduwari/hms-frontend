import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../auth.jsx';
import { RES, LABEL, validate } from '../resources.js';

const fmt = (k, v) => {
  if (v == null || v === '') return '—';
  if (k.includes('time')) return String(v).slice(0, 5);
  if (k === 'created_at') return new Date(v).toLocaleDateString();
  if (['amount', 'unit_price'].includes(k)) return `Rs. ${Number(v).toLocaleString()}`;
  if (k === 'status') return <span className={`pill ${v}`}>{v}</span>;
  return v;
};

export default function Resource({ name }) {
  const cfg = RES[name];
  const { user, access } = useAuth();
  const canWrite = access[name]?.write;
  const isAdmin = user.role === 'admin';
  const [rows, setRows] = useState([]);
  const [look, setLook] = useState({});
  const [q, setQ] = useState('');
  const [form, setForm] = useState(null);
  const [errs, setErrs] = useState({});
  const [msg, setMsg] = useState('');

  const endpoint = name === 'users' ? '/auth/users' : `/${name}`;
  const load = () => api(endpoint).then(setRows).catch((e) => setMsg(e.message));

  useEffect(() => {
    load();
    [...new Set(cfg.fields.filter((f) => f.lookup).map((f) => f.lookup))].forEach((l) =>
      api(`/${l}`).then((d) => setLook((p) => ({ ...p, [l]: d }))).catch(() => {})
    );
  }, []);

  const open = (row) => {
    const values = {};
    cfg.fields.forEach((f) => {
      let x = row?.[f.name] ?? f.def ?? '';
      if (f.type === 'time') x = String(x).slice(0, 5);
      values[f.name] = x;
    });
    setErrs({});
    setMsg('');
    setForm({ id: row?.id, values, orig: { ...values } });
  };

  const submit = async (e) => {
    e.preventDefault();
    const ve = validate(cfg.fields, form.values, form.orig);
    if (Object.keys(ve).length) return setErrs(ve);
    const body = {};
    cfg.fields.forEach((f) => {
      const v = String(form.values[f.name] ?? '').trim();
      body[f.name] = v === '' ? null : f.type === 'number' ? Number(v) : v;
    });
    try {
      await api(form.id ? `${endpoint}/${form.id}` : endpoint, { method: form.id ? 'PATCH' : 'POST', body });
      setForm(null);
      load();
    } catch (ex) {
      setErrs(ex.fields || {});
      setMsg(ex.message);
    }
  };

  const act = async (r, a) => {
    try {
      await api(`${endpoint}/${r.id}`, { method: 'PATCH', body: a.patch });
      load();
    } catch (ex) {
      setMsg(ex.message);
    }
  };

  const del = async (r) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await api(`${endpoint}/${r.id}`, { method: 'DELETE' });
      load();
    } catch (ex) {
      setMsg(ex.message);
    }
  };

  const options = (f) =>
    f.lookup ? (look[f.lookup] || []).map((x) => ({ value: x.id, label: x[LABEL[f.lookup]] })) : (f.options || []).map((o) => ({ value: o, label: o }));

  const shown = rows.filter((r) => JSON.stringify(Object.values(r)).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="bar">
        <h2>{cfg.title}</h2>
        <input className="search" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
        {canWrite && <button className="btn" onClick={() => open(null)}>+ Add</button>}
      </div>
      {msg && !form && <div className="error">{msg}</div>}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>{cfg.cols.map(([, l]) => <th key={l}>{l}</th>)}<th /></tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                {cfg.cols.map(([k]) => <td key={k}>{fmt(k, r[k])}</td>)}
                <td className="acts">
                  {canWrite && cfg.actions?.filter((a) => a.show(r)).map((a) => (
                    <button key={a.label} className="link" onClick={() => act(r, a)}>{a.label}</button>
                  ))}
                  {canWrite && !cfg.noEdit && <button className="link" onClick={() => open(r)}>Edit</button>}
                  {isAdmin && <button className="link danger" onClick={() => del(r)}>Delete</button>}
                </td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={cfg.cols.length + 1} className="muted empty">Nothing here yet</td></tr>}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="overlay" onClick={() => setForm(null)}>
          <form className="card modal" onClick={(e) => e.stopPropagation()} onSubmit={submit} noValidate>
            <h3>{form.id ? 'Edit' : 'Add'} {cfg.title.toLowerCase()}</h3>
            {cfg.fields.map((f) => (
              <div key={f.name} className="field">
                <label>{f.label}{f.required && <span className="req"> *</span>}</label>
                {f.type === 'select' ? (
                  <select value={form.values[f.name]} onChange={(e) => setForm({ ...form, values: { ...form.values, [f.name]: e.target.value } })}>
                    <option value="">{f.required ? 'Select...' : 'None'}</option>
                    {options(f).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea rows="3" value={form.values[f.name]} onChange={(e) => setForm({ ...form, values: { ...form.values, [f.name]: e.target.value } })} />
                ) : (
                  <input type={f.type || 'text'} step={f.type === 'number' ? 'any' : undefined} value={form.values[f.name]} onChange={(e) => setForm({ ...form, values: { ...form.values, [f.name]: e.target.value } })} />
                )}
                {errs[f.name] && <div className="error">{errs[f.name]}</div>}
              </div>
            ))}
            {msg && <div className="error">{msg}</div>}
            <div className="row">
              <button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn">Save</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}