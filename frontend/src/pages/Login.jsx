import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import { ArrowLeft, Check, Heart, Mail, Lock } from 'lucide-react';
import '../styles/auth_premium.css';

const Login = () => {
    const [formData, setFormData] = useState({ login_email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await AuthService.login({
                email: formData.login_email.trim().toLowerCase(),
                password: formData.password
            });
            navigate('/chat');
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-premium-container">
            {/* Back Button */}
            <div className="back-btn-wrapper">
                <Link to="/" className="back-link">
                    <ArrowLeft size={20} /> Back
                </Link>
            </div>

            <div className="auth-card-wrapper">
                {/* Left Side - Teal Panel */}
                <div className="auth-premium-left">
                    <div className="auth-left-content">
                        <div className="feature-image-circle">
                            <Heart size={48} fill="white" color="white" />
                        </div>
                        <h1 className="auth-brand-title">Welcome to ArogyaGPT</h1>
                        <p className="auth-brand-subtitle">Your trusted AI health companion</p>

                        <div className="features-list">
                            <div className="feature-item">
                                <div className="feature-check-icon"><Check size={14} color="white" strokeWidth={3} /></div>
                                <span>Personalized health advice</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-check-icon"><Check size={14} color="white" strokeWidth={3} /></div>
                                <span>Connect with doctors instantly</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-check-icon"><Check size={14} color="white" strokeWidth={3} /></div>
                                <span>Track your health journey</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="auth-premium-right">
                    <div className="auth-form-container">
                        <div className="form-header">
                            <h2 className="form-title">Welcome Back</h2>
                            <p className="form-subtitle">Login to continue your health journey</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="premium-input-group">
                                <label className="premium-label" htmlFor="login_email">Email Address</label>
                                <div className="input-with-icon-wrapper">
                                    <Mail size={18} className="input-icon-left" />
                                    <input
                                        type="email"
                                        id="login_email"
                                        name="login_email"
                                        className="premium-input"
                                        value={formData.login_email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="premium-input-group">
                                <label className="premium-label" htmlFor="password">Password</label>
                                <div className="input-with-icon-wrapper">
                                    <Lock size={18} className="input-icon-left" />
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        className="premium-input"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                                <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
                                    <Link to="/forgot-password" style={{ color: '#10b981', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>
                                        Forgot Password?
                                    </Link>
                                </div>
                            </div>

                            {error && (
                                <div style={{
                                    padding: '0.8rem',
                                    background: '#fee2e2',
                                    color: '#ef4444',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    marginBottom: '1rem',
                                }}>
                                    {error}
                                </div>
                            )}

                            <button type="submit" className="premium-btn" disabled={loading}>
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                        </form>

                        <div className="toggle-text">
                            Don't have an account? <Link to="/register" className="toggle-link">Sign up</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
