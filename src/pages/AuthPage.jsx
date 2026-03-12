import React, { useState } from 'react';
import './Auth.css';
import API from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
    const [isActive, setIsActive] = useState(false);
    const [isCovering, setIsCovering] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    
    const { login } = useAuth();
    const navigate = useNavigate();

    // Animation Logic
    const toggleMode = () => {
        setIsCovering(true);
        setTimeout(() => {
            setIsActive(!isActive);
            setTimeout(() => {
                setIsCovering(false);
            }, 50);
        }, 1000);
    };

    const handleInput = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAuth = async (type) => {
        try {
            const endpoint = type === 'login' ? '/auth/login' : '/auth/register';
            const res = await API.post(endpoint, formData);
            
            if(type === 'login') {
                login(res.data.user, res.data.token);
                navigate('/dashboard');
            } else {
                alert("Registration Success! Switch to Login.");
                toggleMode();
            }
        } catch (err) {
            alert(err.response?.data?.message || "Auth Failed");
        }
    };

    return (
        <div className="auth-body">
            <div className={`auth-card ${isActive ? 'active' : ''} ${isCovering ? 'covering' : ''}`}>
                <div className="curtain"></div>

                <div className="welcome-layer">
                    <div className="w-box w-login">
                        <h1 style={{ fontSize: '3.5rem', fontWeight: 900 }}>WELCOME!</h1>
                        <p>Ready to continue your <br /> Expert Journey?</p>
                    </div>
                    <div className="w-box w-signup">
                        <h1 style={{ fontSize: '3.5rem', fontWeight: 900 }}>JOIN US!</h1>
                        <p>Become a part of the <br /> Sunil community.</p>
                    </div>
                </div>

                {/* LOGIN FORM */}
                <div className="form-content login-side">
                    <h2 className="fw-bold mb-4" style={{ fontSize: '2.2rem' }}>Login</h2>
                    <span className="cyan-tag">Email</span>
                    <div className="input-under">
                        <input type="email" name="email" placeholder="Email" onChange={handleInput} />
                        <i className="fas fa-user"></i>
                    </div>
                    <span className="cyan-tag">Password</span>
                    <div className="input-under">
                        <input type="password" name="password" placeholder="Password" onChange={handleInput} />
                        <i className="fas fa-lock"></i>
                    </div>
                    <button className="btn-neon" onClick={() => handleAuth('login')}>Access System</button>
                    <p className="text-center mt-4 small">New here? <span className="toggle-link" onClick={toggleMode}>Sign Up</span></p>
                </div>

                {/* REGISTER FORM */}
                <div className="form-content signup-side">
                    <h2 className="fw-bold mb-4" style={{ fontSize: '2.2rem' }}>Register</h2>
                    <span className="cyan-tag">Full Name</span>
                    <div className="input-under">
                        <input type="text" name="name" placeholder="Full Name" onChange={handleInput} />
                        <i className="fas fa-id-card"></i>
                    </div>
                    <span className="cyan-tag">Email</span>
                    <div className="input-under">
                        <input type="email" name="email" placeholder="Email" onChange={handleInput} />
                        <i className="fas fa-envelope"></i>
                    </div>
                    <span className="cyan-tag">Password</span>
                    <div className="input-under">
                        <input type="password" name="password" placeholder="Password" onChange={handleInput} />
                        <i className="fas fa-shield-alt"></i>
                    </div>
                    <button className="btn-neon" onClick={() => handleAuth('register')}>Initialize</button>
                    <p className="text-center mt-4 small">Already a member? <span className="toggle-link" onClick={toggleMode}>Log In</span></p>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;