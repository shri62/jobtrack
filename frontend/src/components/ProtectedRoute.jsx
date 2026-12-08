// guards pages: only logged-in users get in
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

const ProtectedRoute = ({ children }) => {
  // read the login box
  const { user, loading } = useAuth();

  // still checking the saved token? show a spinner
  if (loading) return <Spinner />;

  // not logged in? send them to the login page
  if (!user) return <Navigate to="/login" replace />;

  // logged in: show the page inside
  return children;
};

export default ProtectedRoute;
