// the register page (same idea as login, plus a name)
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Register = () => {
  // the register function and who is logged in, from the login box
  const { user, register } = useAuth();
  const navigate = useNavigate();

  // local state: what the user types, plus error and saving
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // already logged in? go to the dashboard
  if (user) return <Navigate to="/" replace />;

  // when the form is sent
  const handleSubmit = async (e) => {
    // stop the browser from reloading the page
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      // send name, email and password to the backend
      await register(name, email, password);
      // success: go to the dashboard
      navigate('/');
    } catch (err) {
      // show the backend's message, e.g. "Email is already registered"
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Create your account</h1>
      <ErrorMessage message={error} />

      <form onSubmit={handleSubmit} className="form">
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password (at least 6 characters)
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />
        </label>

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="muted">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
};

export default Register;
