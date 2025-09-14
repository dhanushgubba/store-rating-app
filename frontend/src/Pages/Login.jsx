import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await API.post('/auth/login', data);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role); // Store role
      // Redirect based on role
      if (res.data.role === 'Normal User') {
        navigate('/stores');
      } else if (res.data.role === 'Store Owner') {
        navigate('/store-owner');
      } else {
        navigate('/admin-stores');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card card">
        <h2 className="login-title">Welcome Back</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Please enter a valid email',
                },
              })}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <div className="error-message">{errors.email.message}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              className={`form-input ${errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
            />
            {errors.password && (
              <div className="error-message">{errors.password.message}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Role:</label>
            <select
              {...register('role', { required: 'Role is required' })}
              className={`form-input ${errors.role ? 'error' : ''}`}
            >
              <option value="">Select Role</option>
              <option value="Normal User">User</option>
              <option value="Admin">Admin</option>
              <option value="Store Owner">Store Owner</option>
            </select>
            {errors.role && (
              <div className="error-message">{errors.role.message}</div>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary login-button"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="signup-link">
          Don't have an account?{' '}
          <a href="/signup">
            <button type="button">Sign up</button>
          </a>
        </div>
      </div>
    </div>
  );
}
