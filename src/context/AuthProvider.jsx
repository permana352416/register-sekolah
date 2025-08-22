// 📁 src/context/AuthProvider.js
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { logApiError } from '../utils/logger'; // 🔍 Logging modular

// ✅ Diekspor agar bisa digunakan di unit test
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // 🔐 Data pengguna aktif
  const [loading, setLoading] = useState(true); // ⏳ Status pemuatan sesi
  const [error, setError] = useState(null);     // ❌ Error saat ambil sesi

  // 🔄 Ambil data pengguna saat komponen pertama kali dimuat
  const fetchUser = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (err) {
      logApiError(err);
      setUser(null);
      setError(err.response?.data?.message || 'Gagal mengambil sesi pengguna');
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Logout pengguna dan reset state
  const logout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (err) {
      logApiError(err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        error,
        logout,
        refetch: fetchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 🧠 Hook akses context untuk komponen lain
export const useAuth = () => useContext(AuthContext);
