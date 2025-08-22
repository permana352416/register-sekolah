import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useLogout from '../hooks/useLogout';

export default function Navbar() {
  const { user, loading } = useAuth();
  const { logout, loading: logoutLoading, error } = useLogout();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>EduPlatform</Link>

      <div style={styles.menu}>
        {loading ? (
          <span>Loading...</span>
        ) : user ? (
          <>
            <span style={styles.greeting}>Hi, {user.name}</span>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={logout} disabled={logoutLoading} style={styles.button}>
              {logoutLoading ? 'Logging out...' : 'Logout'}
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#f5f5f5',
    borderBottom: '1px solid #ddd',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '1.2rem',
    textDecoration: 'none',
    color: '#333',
  },
  menu: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  greeting: {
    fontStyle: 'italic',
    color: '#555',
  },
  link: {
    textDecoration: 'none',
    color: '#007bff',
  },
  button: {
    padding: '0.4rem 0.8rem',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  error: {
    color: 'red',
    marginTop: '0.5rem',
  },
};
