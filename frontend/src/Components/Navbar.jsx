import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/'); // redirect to login
  };

  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>Store Rating App</h2>
      <div style={styles.links}>
        {role === 'Admin' && (
          <>
            <Link to="/dashboard" style={styles.link}>
              Dashboard
            </Link>
          </>
        )}

        {role === 'Normal User' && (
          <>
            <Link to="/stores" style={styles.link}>
              Stores
            </Link>
          </>
        )}

        {role === 'Store Owner' && (
          <>
            <Link to="/store-owner-dashboard" style={styles.link}>
              My Store
            </Link>
          </>
        )}

        <button onClick={handleLogout} style={styles.button}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#1976d2',
    color: '#fff',
  },
  logo: { margin: 0 },
  links: { display: 'flex', alignItems: 'center', gap: '15px' },
  link: { color: '#fff', textDecoration: 'none', fontWeight: 'bold' },
  button: {
    padding: '5px 10px',
    backgroundColor: '#fff',
    color: '#1976d2',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};
