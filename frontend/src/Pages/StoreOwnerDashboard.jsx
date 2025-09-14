import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function StoreOwnerDashboard() {
  const [storeData, setStoreData] = useState(null);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  // Store info form state
  const [storeForm, setStoreForm] = useState({
    name: '',
    email: '',
    address: '',
  });
  const [storeFormError, setStoreFormError] = useState('');
  const [storeFormSuccess, setStoreFormSuccess] = useState('');

  useEffect(() => {
    fetchStoreRatings();
  }, []);

  const fetchStoreRatings = async () => {
    try {
      const res = await API.get('/store-owner/my-store-ratings');
      setStoreData(res.data);
    } catch {
      // If store not found, set storeData to null
      setStoreData({ store: null });
    }
  };

  const validateStoreForm = (form) => {
    if (!form.name || form.name.length < 3 || form.name.length > 60)
      return 'Store name must be 3-60 characters';
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email))
      return 'Valid email required';
    if (!form.address || form.address.length > 400)
      return 'Address max 400 characters';
    return '';
  };

  const handleStoreFormChange = (e) => {
    setStoreForm({ ...storeForm, [e.target.name]: e.target.value });
    setStoreFormError('');
    setStoreFormSuccess('');
  };

  const handleStoreFormSubmit = async (e) => {
    e.preventDefault();
    const error = validateStoreForm(storeForm);
    setStoreFormError(error);
    if (error) return;
    try {
      await API.post('/admin/add-store', {
        ...storeForm,
        ownerId: JSON.parse(atob(localStorage.getItem('token').split('.')[1]))
          .id,
      });
      setStoreFormSuccess('Store created successfully!');
      setStoreForm({ name: '', email: '', address: '' });
      fetchStoreRatings();
    } catch {
      setStoreFormError('Failed to create store');
    }
  };

  const validatePassword = (pwd) => {
    if (!pwd) return 'Password is required';
    if (pwd.length < 8 || pwd.length > 16)
      return 'Password must be 8-16 characters';
    if (!/[A-Z]/.test(pwd)) return 'Must include at least one uppercase letter';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd))
      return 'Must include at least one special character';
    return '';
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setPasswordError(validatePassword(e.target.value));
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    const error = validatePassword(password);
    setPasswordError(error);
    if (error) return;
    try {
      await API.post('/store-owner/update-password', { password });
      setSuccessMsg('Password updated successfully!');
      setPassword('');
    } catch {
      setSuccessMsg('');
      setPasswordError('Failed to update password');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (!storeData || storeData.store === undefined) return <p>Loading...</p>;

  // If store does not exist, show form
  if (!storeData.store) {
    return (
      <div className="store-owner-dashboard">
        <h1>Welcome, Store Owner!</h1>
        <h2>Create Your Store</h2>
        <form onSubmit={handleStoreFormSubmit} style={{ maxWidth: '400px' }}>
          <div className="form-group">
            <label>Store Name</label>
            <input
              type="text"
              name="name"
              value={storeForm.name}
              onChange={handleStoreFormChange}
              className="form-input"
              placeholder="Store Name"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={storeForm.email}
              onChange={handleStoreFormChange}
              className="form-input"
              placeholder="Store Email"
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={storeForm.address}
              onChange={handleStoreFormChange}
              className="form-input"
              placeholder="Store Address"
              maxLength={400}
            />
          </div>
          {storeFormError && (
            <div className="error-message">{storeFormError}</div>
          )}
          {storeFormSuccess && (
            <div className="success-message">{storeFormSuccess}</div>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: '10px' }}
          >
            Create Store
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="store-owner-dashboard">
      <h1>Store Owner Dashboard</h1>
      <h2>{storeData.store.name}</h2>
      <p>Address: {storeData.store.address}</p>
      <p>Average Rating: {storeData.averageRating}</p>
      <button
        onClick={handleLogout}
        className="btn btn-secondary"
        style={{ float: 'right', marginTop: '-60px' }}
      >
        Logout
      </button>

      <h3>User Ratings:</h3>
      <ul>
        {storeData.ratings.map((r) => (
          <li key={r.id}>
            {r.User.name} ({r.User.email}): {r.rating}
          </li>
        ))}
      </ul>

      <h3>Update Password</h3>
      <form onSubmit={handlePasswordUpdate} style={{ maxWidth: '350px' }}>
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="New Password"
          className="form-input"
        />
        {passwordError && <div className="error-message">{passwordError}</div>}
        <button
          type="submit"
          className="btn btn-primary"
          style={{ marginTop: '10px' }}
        >
          Update Password
        </button>
        {successMsg && <div className="success-message">{successMsg}</div>}
      </form>
    </div>
  );
}
