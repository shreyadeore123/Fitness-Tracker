
import React, { useEffect, useState } from 'react';
import { apiFetch } from '../api/client';

const today = () => new Date().toLocaleDateString('en-CA');

const ResourcePage = ({ title, subtitle, endpoint, fields, columns }) => {
  const empty = () =>
    Object.fromEntries(
      fields.map((f) => [
        f.name,
        f.type === 'date' ? today() : f.default ?? '',
      ])
    );

  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const load = async () => {
    setFetching(true);
    const { data, error: apiError } = await apiFetch(endpoint);

    if (!apiError) {
      setRows(Array.isArray(data) ? data : data?.results ?? []);
    } else {
      setError(apiError.message || 'Unable to load records.');
    }

    setFetching(false);
  };

  useEffect(() => {
    load();
  }, [endpoint]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const body = {};

    fields.forEach((f) => {
      if (form[f.name] === '' && !f.required) return;
      body[f.name] =
        f.type === 'number' ? Number(form[f.name]) : form[f.name];
    });

    const { error: apiError } = await apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });

    setLoading(false);

    if (apiError) {
      setError(
        apiError.fieldErrors
          ? Object.values(apiError.fieldErrors).flat().join(' ')
          : apiError.message
      );
      return;
    }

    setForm(empty());
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this record?')) return;

    const { error: apiError } = await apiFetch(`${endpoint}${id}/`, {
      method: 'DELETE',
    });

    if (apiError) {
      setError(apiError.message || 'Unable to delete record.');
      return;
    }

    await load();
  };

  const exportCsv = () => {
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [columns.map(([, l]) => esc(l)).join(',')];

    rows.forEach((row) =>
      lines.push(columns.map(([k]) => esc(row[k])).join(','))
    );

    const blob = new Blob([lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <section className="resource-page">
      <header className="resource-header">
        <div>
          <span className="resource-eyebrow">FITTRACK / TRACKER</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>

        <div className="resource-count">
          <span>Total records</span>
          <strong>{rows.length}</strong>
        </div>
      </header>

      {error && (
        <div className="resource-alert">
          <span>!</span>
          {error}
        </div>
      )}

      <div className="resource-card">
        <div className="resource-card-heading">
          <div>
            <span className="resource-step">01 / NEW ENTRY</span>
            <h2>Add {title.toLowerCase()} record</h2>
            <p>Enter your details below to update your fitness history.</p>
          </div>
          <div className="resource-heading-icon">＋</div>
        </div>

        <form className="resource-form" onSubmit={submit}>
          <div className="resource-fields">
            {fields.map((f) => (
              <div className="resource-field" key={f.name}>
                <label htmlFor={f.name}>{f.label}</label>

                {f.options ? (
                  <select
                    id={f.name}
                    value={form[f.name]}
                    onChange={(e) =>
                      setForm({ ...form, [f.name]: e.target.value })
                    }
                    required={f.required !== false}
                  >
                    <option value="">Select...</option>
                    {f.options.map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={f.name}
                    type={f.type ?? 'text'}
                    min={f.min}
                    step={f.step}
                    value={form[f.name]}
                    placeholder={f.placeholder}
                    onChange={(e) =>
                      setForm({ ...form, [f.name]: e.target.value })
                    }
                    required={f.required !== false}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="resource-form-footer">
            <p>* Required fields must be completed.</p>
            <button className="resource-submit" type="submit" disabled={loading}>
              {loading ? 'Saving...' : '＋ Add record'}
            </button>
          </div>
        </form>
      </div>

      <div className="resource-card resource-history">
        <div className="resource-history-heading">
          <div>
            <span className="resource-step">02 / YOUR DATA</span>
            <h2>Record history</h2>
            <p>Review and manage your previous entries.</p>
          </div>

          <button
            className="resource-export"
            type="button"
            onClick={exportCsv}
            disabled={rows.length === 0}
          >
            ↓ Export CSV
          </button>
        </div>

        {fetching ? (
          <div className="resource-empty">Loading records...</div>
        ) : rows.length === 0 ? (
          <div className="resource-empty">
            <div className="resource-empty-icon">◷</div>
            <h3>No records yet</h3>
            <p>Add your first record using the form above.</p>
          </div>
        ) : (
          <div className="resource-table-wrap">
            <table className="resource-table">
              <thead>
                <tr>
                  {columns.map(([, label]) => (
                    <th key={label}>{label}</th>
                  ))}
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    {columns.map(([key, label]) => (
                      <td key={label}>{row[key] ?? '—'}</td>
                    ))}
                    <td>
                      <button
                        className="resource-delete"
                        type="button"
                        onClick={() => remove(row.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResourcePage;

