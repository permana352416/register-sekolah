import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    console.log('✅ Komponen Dashboard termount');

    const fetchUser = async () => {
      try {
        const res = await api.get('/user/profile');
        console.log('📥 Data user:', res.data);
        setUser(res.data.user);
      } catch (err) {
        console.error('❌ Gagal ambil profil:', err.response?.data || err.message);
        setError('Sesi kadaluarsa. Silakan login ulang.');
        setTimeout(() => navigate('/login'), 2000);
      }
    };

    fetchUser();
  }, [navigate]);

  if (error) {
    return (
      <div role="alert" style={styles.errorBox} aria-live="assertive">
        <p>❌ {error}</p>
        <div style={styles.debugBox}>
          <strong>Komponen aktif:</strong> Dashboard.jsx
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={styles.loadingBox} aria-live="polite">
        <p>⏳ Memuat data pengguna...</p>
        <div style={styles.debugBox}>
          <strong>Komponen aktif:</strong> Dashboard.jsx
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard" aria-label="Halaman Dashboard">
      <h2>👋 Selamat datang, {user.name}!</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role || 'User'}</p>

      <div style={styles.debugBox}>
        <strong>Payload user:</strong>
        <pre style={styles.payload}>{JSON.stringify(user, null, 2)}</pre>
      </div>

      <div style={styles.moduleBox}>
        <p>📦 Modul tambahan bisa ditampilkan di sini.</p>
      </div>
    </div>
  );
}

const styles = {
  errorBox: {
    backgroundColor: '#ffecec',
    color: '#d8000c',
    padding: '12px',
    borderRadius: '6px',
    marginTop: '20px',
    textAlign: 'center',
  },
  loadingBox: {
    textAlign: 'center',
    marginTop: '40px',
    fontStyle: 'italic',
    color: '#555',
  },
  debugBox: {
    marginTop: '16px',
    border: '1px dashed red',
    padding: '8px',
    backgroundColor: '#fff8f8',
    fontSize: '14px',
  },
  payload: {
    backgroundColor: '#f4f4f4',
    padding: '6px',
    fontSize: '12px',
    marginTop: '4px',
  },
  moduleBox: {
    marginTop: '24px',
    padding: '12px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    backgroundColor: '#f9f9f9',
  },
};

export default Dashboard;
