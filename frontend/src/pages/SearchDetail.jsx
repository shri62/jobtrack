// the board page for one job search
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/api';
import { useAuth } from '../context/AuthContext';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import StatusColumn from '../components/StatusColumn.jsx';
import ApplicationForm from '../components/ApplicationForm';

// the five stages, in board order
const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

const SearchDetail = () => {
  // the job search id from the url, e.g. /searches/6b17...
  const { id } = useParams();
  const { token } = useAuth();

  // load the job search, and its applications
  const { data: search, loading: searchLoading, error: searchError } = useFetch(`/searches/${id}`);
  const {
    data: applications,
    setData: setApplications,
    loading: appsLoading,
    error: appsError,
  } = useFetch(`/searches/${id}/applications`);

  // local state: is the form open, which application is being edited, any action error
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [actionError, setActionError] = useState('');

  // open the form empty, to add
  const openNew = () => {
    setEditing(null);
    setShowForm(true);
  };

  // open the form filled in, to edit
  const openEdit = (app) => {
    setEditing(app);
    setShowForm(true);
  };

  // close the form
  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  // swap one application in the list for its updated version
  const replaceInList = (updated) => {
    setApplications((list) => list.map((app) => (app._id === updated._id ? updated : app)));
  };

  // save from the form: edit if we are editing, otherwise add
  // errors are shown by the form itself
  const saveApplication = async (formData) => {
    if (editing) {
      const updated = await apiRequest(`/searches/${id}/applications/${editing._id}`, {
        method: 'PUT',
        body: formData,
        token,
      });
      replaceInList(updated);
    } else {
      const created = await apiRequest(`/searches/${id}/applications`, {
        method: 'POST',
        body: formData,
        token,
      });
      setApplications((list) => [created, ...list]);
    }
    closeForm();
  };

  // change the stage from the dropdown on a card
  const changeStatus = async (app, status) => {
    setActionError('');
    try {
      const updated = await apiRequest(`/searches/${id}/applications/${app._id}`, {
        method: 'PUT',
        body: { status },
        token,
      });
      replaceInList(updated);
    } catch (err) {
      setActionError(err.message);
    }
  };

  // delete an application, after asking first
  const deleteApplication = async (app) => {
    if (!window.confirm(`Delete ${app.company}?`)) return;
    setActionError('');
    try {
      await apiRequest(`/searches/${id}/applications/${app._id}`, { method: 'DELETE', token });
      setApplications((list) => list.filter((item) => item._id !== app._id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  // still loading: show the spinner
  if (searchLoading || appsLoading) return <Spinner text="Loading board..." />;

  // job search not found or not yours: show the error and a way back
  if (searchError) {
    return (
      <div className="center">
        <ErrorMessage message={searchError} />
        <Link to="/">Back to dashboard</Link>
      </div>
    );
  }

  // everything loaded: show the board
  const list = applications || [];

  return (
    <div>
      <Link to="/" className="back-link">← Back to dashboard</Link>

      <div className="page-header">
        <div>
          <h1>{search.name}</h1>
          {search.description && <p className="muted">{search.description}</p>}
        </div>
        <button className="btn" onClick={openNew}>+ Add application</button>
      </div>

      <ErrorMessage message={appsError || actionError} />

      {showForm && (
        <ApplicationForm
          key={editing ? editing._id : 'new'}
          statuses={STATUSES}
          initial={editing}
          onSave={saveApplication}
          onCancel={closeForm}
        />
      )}

      {list.length === 0 && !showForm && (
        <p className="empty">No applications yet. Click "Add application" to add your first one.</p>
      )}

      <div className="board">
        {STATUSES.map((status) => (
          <StatusColumn
            key={status}
            status={status}
            statuses={STATUSES}
            applications={list.filter((app) => app.status === status)}
            onStatusChange={changeStatus}
            onEdit={openEdit}
            onDelete={deleteApplication}
          />
        ))}
      </div>
    </div>
  );
};

export default SearchDetail;
