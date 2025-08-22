// 📁 src/hooks/useRegister.js
import { useState } from 'react';
import axios from '../services/api';
import { logApiError } from '../utils/logger'; // ✅ Konsisten logging

const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 📝 Register user baru
  const register = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post('/api/register', formData);
      return res.data; // ⬅️ Bisa langsung dipakai di komponen
    } catch (err) {
      logApiError(err); // ✅ Logging terpusat
      const msg = err.response?.data?.message || 'Register gagal';
      setError(msg);
      return null; // ⬅️ Konsisten return untuk error case
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    loading,
    error,
  };
};

export default useRegister;
