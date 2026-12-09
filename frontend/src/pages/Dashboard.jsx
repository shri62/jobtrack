// the dashboard: all my job searches
import { useState } from 'react';
import { apiRequest } from '../api/api';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import SearchCard from '../components/SearchCard';
import SearchForm from '../components/SearchForm';

const Dashboard = () => {
  const { token } = useAuth();

  // load my job searches from the backend
  const { data: searches, setData: setSearches, loading, error } = useFetch('/searches');

  // local state: is the form open, which job search is being edited, any action error
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [actionError, setActionError] = useState('');

  // open the form empty, to create
  const openNew = () => {
    setEditing(null);
    setShowForm(true);
  };

  // open the form filled in, to edit
  const openEdit = (search) => {
    setEditing(search);
    setShowForm(true);
  };

  // close the form
  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  // save from the form: edit if we are editing, otherwise create
  // errors are shown by the form itself
  const saveSearch = async (formData) => {
    if (editing) {
      const updated = await apiRequest(`/searches/${editing._id}`, {
        method: 'PUT',
        body: formData,
        token,
      });
      setSearches((list) => list.map((item) => (item._id === updated._id ? updated : item)));
    } else {
      const created = await apiRequest('/searches', {
        method: 'POST',
        body: formData,
        token,
      });
      setSearches((list) => [created, ...list]);
    }
    closeForm();
  };

  // delete a job search, after asking first
  const deleteSearch = async (search) => {
    if (!window.confirm(`Delete "${search.name}" and all its applications?`)) return;
    setActionError('');
    try {
      await apiRequest(`/searches/${search._id}`, { method: 'DELETE', token });
      setSearches((list) => list.filter((item) => item._id !== search._id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  // still loading: show the spinner
  if (loading) return <Spinner text="Loading your job searches..." />;

  const list = searches || [];

  return (
    <div>
      <div className="page-header">
        <h1>My Job Searches</h1>
        <button className="btn" onClick={openNew}>+ New job search</button>
      </div>

      <ErrorMessage message={error || actionError} />

      {showForm && (
        <SearchForm
          key={editing ? editing._id : 'new'}
          initial={editing}
          onSave={saveSearch}
          onCancel={closeForm}
        />
      )}

      {list.length === 0 && !showForm && !error && (
        <p className="empty">You have no job searches yet. Click "New job search" to create your first one.</p>
      )}

      <div className="grid">
        {list.map((search) => (
          <SearchCard key={search._id} search={search} onEdit={openEdit} onDelete={deleteSearch} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
