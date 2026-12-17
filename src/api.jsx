export async function api(path, { method = 'GET', body } = {}) {
  const s = JSON.parse(localStorage.getItem('hms') || 'null');
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(s ? { Authorization: `Bearer ${s.token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && s) {
      localStorage.removeItem('hms');
      location.reload();
    }
    const err = new Error(data.error || 'Request failed');
    err.fields = Object.fromEntries((data.details || []).map((d) => [d.field, d.message]));
    throw err;
  }
  return data;
}