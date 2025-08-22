import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('✅ Komponen Login termount');
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const payload = {
      email: form.email.trim(),
      password: form.password.trim(),
    };

    console.log('📤 Payload login:', payload);

    try {
      const res = await api.post('/auth/login', payload, { withCredentials: true });
      console.log('📥 Respons login:', res.data);

      const user = res.data.user || res.data;

      if (user?.id) {
        setSuccess('✅ Login berhasil. Mengarahkan...');
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        setError('Login gagal: data user tidak ditemukan.');
      }
    } catch (err) {
      console.error('❌ Error login:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Terjadi kesalahan saat login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" aria-label="Formulir Login">
      <h2>Login</h2>

      {/* 🔍 Audit trail visual */}
      <div style={styles.debugBox}>
        <strong>Komponen aktif:</strong> Login.jsx<br />
        <strong>Payload:</strong>
        <pre style={styles.payload}>{JSON.stringify(form, null, 2)}</pre>
      </div>

      <form onSubmit={handleSubmit} aria-describedby="login-feedback">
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
          {loading ? '⏳ Memproses...' : 'Masuk'}
        </button>
      </form>

      <div id="login-feedback" style={styles.feedback} aria-live="polite">
        {error && <p className="error" style={styles.error}>❌ {error}</p>}
        {success && <p className="success" style={styles.success}>{success}</p>}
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

export default Login;
