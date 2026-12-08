// the login page
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorMessage from '../components/ErrorMessage';

const Login = () => {
  // the login function and who is logged in, from the login box
  const { user, login } = useAuth();
  const navigate = useNavigate();

  // local state: what the user types, plus error and saving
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
      // send email and password to the backend
      await login(email, password);
      // success: go to the dashboard
      navigate('/');
    } catch (err) {
      // show the backend's message, e.g. "Incorrect email or password"
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Welcome back</h1>
      <ErrorMessage message={error} />

      <form onSubmit={handleSubmit} className="form">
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
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="muted">
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;
