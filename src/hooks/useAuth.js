// 📁 src/hooks/useAuth.js
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { logApiError } from '../utils/logger'; // 🔍 Modular logging

export default function useAuth({ redirectIfUnauth = false } = {}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 🔄 Ambil data user dari endpoint /auth/me
  const fetchUser = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      logApiError(err); // Modular log
      setUser(null);
      const msg = err.response?.data?.message || 'Gagal mengambil data user';
      setError(msg);

      // 🔁 Redirect opsional jika sesi tidak valid
      if (redirectIfUnauth) {
        setTimeout(() => navigate('/login'), 1500);
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, redirectIfUnauth]);

  // 🚪 Logout user dan reset state
  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (err) {
      logApiError(err);
    }
  }, []);

  // 🚀 Validasi sesi saat komponen mount
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return {
    user,
    loading,
    error,
    logout,
    setUser,
    refetch: fetchUser,
  };
}
