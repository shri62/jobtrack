// a reusable hook: loads data from the backend and tracks loading and errors
import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api/api';
import { useAuth } from '../context/AuthContext';

const useFetch = (path) => {
  // the token, so the backend knows who is asking
  const { token } = useAuth();

  // the data, whether it is still loading, and any error
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // the function that loads the data
  // useCallback keeps the same function unless path or token change
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await apiRequest(path, { token });
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [path, token]);

  // load when the page opens, and again if path or token change
  useEffect(() => {
    load();
  }, [load]);

  // give the page everything it needs
  // setData lets the page update the list without loading again
  return { data, setData, loading, error, reload: load };
};

export default useFetch;
