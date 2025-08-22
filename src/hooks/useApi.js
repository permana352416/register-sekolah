// 📁 src/hooks/useApi.js
import { useState, useEffect } from 'react';
import api from '../services/api';

export function useApi({ method = 'get', url, body = null, trigger = true }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!trigger || !url) return;

    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api[method](url, body);
        setData(res.data);
      } catch (err) {
        const msg = err.response?.data?.message || err.message;
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [method, url, body, trigger]);

  return { data, error, loading };
}
