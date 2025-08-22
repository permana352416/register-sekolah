// 📁 src/hooks/useLogin.js
import { useState } from 'react';
import axios from '../services/api';
import { useAuth } from '../context/AuthProvider';
import { logApiError } from '../utils/logger'; // 🔍 Logging modular

const useLogin = () => {
  const { setUser } = useAuth(); // ⬅️ Inject user ke context global
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔐 Fungsi login: kirim kredensial dan update context
  const login = async (credentials) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post('/api/login', credentials);
      setUser(res.data); // ⬅️ Update global user state
      return { success: true, data: res.data };
    } catch (err) {
      logApiError(err); // ✅ Logging terpusat
      const msg = err.response?.data?.message || 'Login gagal';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    loading,
    error,
  };
};

export default useLogin;
