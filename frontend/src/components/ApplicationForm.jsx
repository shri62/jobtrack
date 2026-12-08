// the form to add or edit an application
import { useState } from 'react';
import ErrorMessage from './ErrorMessage';

// what a new, empty form looks like
const emptyForm = { company: '', position: '', description: '', jobUrl: '', status: 'Wishlist' };

const ApplicationForm = ({ statuses, initial, onSave, onCancel }) => {
  // if editing, start with the application's values, otherwise start empty
  const [form, setForm] = useState(() =>
    initial
      ? {
          company: initial.company,
          position: initial.position,
          description: initial.description || '',
          jobUrl: initial.jobUrl || '',
          status: initial.status,
        }
      : emptyForm
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // one change handler for every box, using the box's name
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // send the form to the page, which talks to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form card">
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>
      <ErrorMessage message={error} />

      <label>
        Company
        <input name="company" value={form.company} onChange={handleChange} required />
      </label>

      <label>
        Position
        <input name="position" value={form.position} onChange={handleChange} required />
      </label>

      <label>
        Job link
        <input
          name="jobUrl"
          type="url"
          value={form.jobUrl}
          onChange={handleChange}
          placeholder="https://..."
        />
      </label>

      <label>
        Notes
        <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
      </label>

      <label>
        Stage
        <select name="status" value={form.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <div className="form-actions">
        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button className="btn btn-light" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ApplicationForm;
