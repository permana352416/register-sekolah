// 📁 src/hooks/useLogout.js
import { useState } from 'react';
import { useAuth } from '../context/AuthProvider';
import api from '../api/axios';
import { logApiError } from '../utils/logger'; // 🔍 Modular logging

const useLogout = () => {
  const { setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🚪 Logout user dan reset context
  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      await api.post('/auth/logout');
      setUser(null); // ⬅️ Clear user dari global context
    } catch (err) {
      logApiError(err); // Konsisten dengan sistem logging
      const msg = err.response?.data?.message || 'Logout gagal';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return {
    logout,
    loading,
    error,
  };
};

export default useLogout;
