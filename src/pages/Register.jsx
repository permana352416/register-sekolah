import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('✅ Komponen Register termount');
  }, []);

  const validateForm = () => {
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      return 'Semua field wajib diisi.';
    }
    if (form.password.length < 6) {
      return 'Password minimal 6 karakter.';
    }
    return null;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const validationError = validateForm();
    if (validationError) {
      console.warn('⚠️ Validasi gagal:', validationError);
      setError(validationError);
      setLoading(false);
      return;
    }

    console.log('📤 Mengirim data registrasi:', form);

    try {
      const res = await api.post('/auth/register', form, { withCredentials: true });
      console.log('✅ Registrasi berhasil:', res.data);
      setSuccess(res.data.message || 'Registrasi berhasil.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      console.error('❌ Gagal registrasi:', err.response || err);
      setError(err.response?.data?.message || 'Terjadi kesalahan pada server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" aria-label="Formulir Registrasi">
      <h2>Register</h2>

      {/* 🔍 Audit trail visual */}
      <div style={styles.debugBox}>
        <strong>Komponen aktif:</strong> Register.jsx<br />
        <strong>Payload:</strong>
        <pre style={styles.payload}>{JSON.stringify(form, null, 2)}</pre>
      </div>

      <form onSubmit={handleSubmit} aria-describedby="form-feedback">
        <label htmlFor="name">Nama Lengkap</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Nama Lengkap"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? '⏳ Memproses...' : 'Daftar'}
        </button>
      </form>

      <div id="form-feedback" style={styles.feedback} aria-live="polite">
        {error && <p className="error" style={styles.error}>❌ {error}</p>}
        {success && <p className="success" style={styles.success}>✅ {success}</p>}
      </div>
    </div>
  );
}

const styles = {
  debugBox: {
    border: '1px dashed red',
    padding: '8px',
    marginBottom: '12px',
    backgroundColor: '#fff8f8',
    fontSize: '14px',
  },
  payload: {
    backgroundColor: '#f4f4f4',
    padding: '6px',
    fontSize: '12px',
    marginTop: '4px',
  },
  feedback: {
    marginTop: '12px',
  },
  error: {
    color: 'red',
    fontWeight: 'bold',
  },
  success: {
    color: 'green',
    fontWeight: 'bold',
  }
};

export default Register;
