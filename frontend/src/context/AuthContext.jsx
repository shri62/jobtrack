// bring in react tools and api helper

import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/api';

//cretae the shared box for login information
const AuthContext = createContext(null);

//the provider: wraps the whole app and fills the box
export const AuthProvider = ({ children }) => {
    //the token: start with the one saved in the browser (if any )
    const [token, setToken] = useState(() => localStorage.getItem('token'));
// The logged-in user's details (name, email)
  const [user, setUser] = useState(null);

  // True while we check a saved token when the page first loads
  const [loading, setLoading] = useState(Boolean(token));

  // whenever the token changes, find out who it belongs to
  useEffect(() => {
    // No token: nobody is logged in
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    let ignore = false; // stops old answers from updating the page

    apiRequest('/users/me', { token })
      .then((data) => {
        if (!ignore) setUser(data); // token is good: save the user
      })
      .catch(() => {
        // token expired or fake: log out
        if (!ignore) {
          localStorage.removeItem('token');
          setToken(null);
        }
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // cleanup: if the token changes again before the answer arrives
    return () => {
      ignore = true;
    };
  }, [token]); // run again only when the token changes

  // save the token and user after login or register
  const saveSession = (data) => {
    localStorage.setItem('token', data.token); // keep it after a page refresh
    setToken(data.token);
    setUser(data.user);
  };

  // log in: send email + password to the backend
  const login = async (email, password) => {
    const data = await apiRequest('/users/login', {
      method: 'POST',
      body: { email, password },
    });
    saveSession(data);
  };

  //  register: send name + email + password to the backend
  const register = async (name, email, password) => {
    const data = await apiRequest('/users/register', {
      method: 'POST',
      body: { name, email, password },
    });
    saveSession(data);
  };

  //  log out: forget the token and user
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // put everything in the box, so any page can use it
  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// a custom hook, so pages can write: const { user, login } = useAuth();
export const useAuth = () => useContext(AuthContext);


