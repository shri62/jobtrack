// bring in react tools and api helper

import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/api';

//cretae the shared box for login information
const AuthContext = createContext(null);

//the provider: wraps the whole app and fills the box
export const AuthProvider = ({ childern }) => {
    //the token: start with the one saved in the browser (if any )
    const [token, setToken] = useState(() => localStorage.getItem('token'));

    
}
