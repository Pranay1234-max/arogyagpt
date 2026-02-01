import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import { ArrowLeft, Check, Heart, Mail, Lock } from 'lucide-react';
import '../styles/auth_premium.css';

const ForgotPassword = () => {
    const [formData, setFormData] = useState({ email: '', newPassword: '', confirmPassword: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });

        if (formData.newPassword !== formData.confirmPassword) {
            setStatus({ type: 'error', message: 'Passwords do not match' });
            return;
        }

        setLoading(true);
        try {
            const response = await AuthService.resetPassword({
                email: formData.email.trim().toLowerCase(),
                newPassword: formData.newPassword
            });

            if (response.success) {
                setStatus({ type: 'success', message: 'Password reset successfully! Redirecting to login...' });
                setTimeout(() => navigate('/login'), 2000);
            } else {
                setStatus({ type: 'error', message: response.message || 'Reset failed' });
            }
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.message || err.message || "Reset failed" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-premium-container">
            <div className="back-btn-wrapper">
                <Link to="/login" className="back-link">
                    <ArrowLeft size={20} /> Back to Login
                </Link>
            </div>

            <div className="auth-card-wrapper">
                <div className="auth-premium-left">
                    <div className="auth-left-content">
                        <div className="feature-image-circle">
                            <Lock size={48} fill="white" color="white" />
                        </div>
                        <h1 className="auth-brand-title">Secure Your Account</h1>
                        <p className="auth-brand-subtitle">Reset your password to regain access</p>

                        <div className="features-list">
                            <div className="feature-item">
                                <div className="feature-check-icon"><Check size={14} color="white" strokeWidth={3} /></div>
                                <span>Fast & Secure Reset</span>
                            </div>
                            <div className="feature-item">
                                <div className="feature-check-icon"><Check size={14} color="white" strokeWidth={3} /></div>
                                <span>AI-Driven Security</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-premium-right">
                    <div className="auth-form-container">
                        <div className="form-header">
                            <h2 className="form-title">Reset Password</h2>
                            <p className="form-subtitle">Enter your email and a new password</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="premium-input-group">
                                <label className="premium-label">Email Address</label>
                                <div className="input-with-icon-wrapper">
                                    <Mail size={18} className="input-icon-left" />
                                    <input
                                        type="email"
                                        name="email"
                                        className="premium-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="premium-input-group">
                                <label className="premium-label">New Password</label>
                                <div className="input-with-icon-wrapper">
                                    <Lock size={18} className="input-icon-left" />
                                    <input
                                        type="password"
                                        name="newPassword"
                                        className="premium-input"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                        placeholder="New password"
                                        required
                                        minLength="6"
                                    />
                                </div>
                            </div>

                            <div className="premium-input-group">
                                <label className="premium-label">Confirm Password</label>
                                <div className="input-with-icon-wrapper">
                                    <Lock size={18} className="input-icon-left" />
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        className="premium-input"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm new password"
                                        required
                                    />
                                </div>
                            </div>

                            {status.message && (
                                <div style={{
                                    padding: '0.8rem',
                                    background: status.type === 'error' ? '#fee2e2' : '#dcfce7',
                                    color: status.type === 'error' ? '#ef4444' : '#10b981',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    marginBottom: '1rem',
                                    textAlign: 'center'
                                }}>
                                    {status.message}
                                </div>
                            )}

                            <button type="submit" className="premium-btn" disabled={loading}>
                                {loading ? 'Processing...' : 'Reset Password'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
