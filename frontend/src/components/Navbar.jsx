// the top bar: logo, and login/logout links
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  // read who is logged in, and the logout function
  const { user, logout } = useAuth();

  // lets code move to another page
  const navigate = useNavigate();

  // log out, then go to the login page
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      {/* the logo: click it to go to the dashboard */}
      <Link to="/" className="brand">JobTrack</Link>

      <nav className="nav-links">
        {user ? (
          // logged in: show the name and a logout button
          <>
            <span className="hello">Hi, {user.name}</span>
            <button className="btn btn-light" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          // logged out: show login and register links
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
