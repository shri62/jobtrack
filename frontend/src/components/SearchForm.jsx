// the form to create or edit a job search
import { useState } from 'react';
import ErrorMessage from './ErrorMessage';

const SearchForm = ({ initial, onSave, onCancel }) => {
  // if editing, start with the job search's values, otherwise start empty
  const [name, setName] = useState(initial ? initial.name : '');
  const [description, setDescription] = useState(initial ? initial.description || '' : '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // send the form to the dashboard, which talks to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave({ name, description });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form card">
      <h2>{initial ? 'Edit job search' : 'New job search'}</h2>
      <ErrorMessage message={error} />

      <label>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Frontend Jobs 2027"
          maxLength={100}
          required
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. React roles, remote is ok"
          maxLength={500}
          rows={3}
        />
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

export default SearchForm;
