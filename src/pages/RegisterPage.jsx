import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axiosInstance';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Backend endpoint: /api/auth/register
      const res = await API.post('/auth/register', formData);
      alert("Registration Successful! Please login.");
      navigate('/login'); // Success hone par login page pe bhej dena
    } catch (err) {
      setError(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm border-0" style={{ width: '450px' }}>
        <div className="card-body p-5">
          <h3 className="card-title text-center mb-4 fw-bold text-primary">Create Account</h3>
          
          {error && <div className="alert alert-danger p-2 small">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input 
                type="text" name="name" className="form-control" placeholder="Aryan"
                required onChange={handleChange} 
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input 
                type="email" name="email" className="form-control" placeholder="name@example.com"
                required onChange={handleChange} 
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input 
                type="password" name="password" className="form-control" placeholder="••••••••"
                required onChange={handleChange} 
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
              Sign Up
            </button>
          </form>

          <p className="text-center mt-4 mb-0">
            Already have an account? <Link to="/login" className="text-decoration-none">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;