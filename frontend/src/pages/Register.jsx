
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/authService';
import { ArrowLeft, Check, Heart, User, Phone, Mail, Lock } from 'lucide-react';
import '../styles/auth_premium.css';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            await AuthService.register({
                fullName: formData.fullName,
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                phoneNumber: formData.phoneNumber
            });
            navigate('/login');
        } catch (err) {
            setError('Registration failed. Email might be already in use.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-premium-container mobile-padded">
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
                        <h1 className="auth-brand-title">Join ArogyaGPT</h1>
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
                            <h2 className="form-title">Create Account</h2>
                            <p className="form-subtitle">Start your health journey with us</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="premium-input-group">
                                    <label className="premium-label" htmlFor="fullName">Full Name</label>
                                    <div className="input-with-icon-wrapper">
                                        <User size={18} className="input-icon-left" />
                                        <input
                                            type="text"
                                            id="fullName"
                                            name="fullName"
                                            className="premium-input"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="premium-input-group">
                                    <label className="premium-label" htmlFor="phoneNumber">Phone</label>
                                    <div className="input-with-icon-wrapper">
                                        <Phone size={18} className="input-icon-left" />
                                        <input
                                            type="tel"
                                            id="phoneNumber"
                                            name="phoneNumber"
                                            className="premium-input"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            placeholder="9876543210"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="premium-input-group">
                                <label className="premium-label" htmlFor="email">Email Address</label>
                                <div className="input-with-icon-wrapper">
                                    <Mail size={18} className="input-icon-left" />
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="premium-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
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
                                            placeholder="••••••"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="premium-input-group">
                                    <label className="premium-label" htmlFor="confirmPassword">Confirm</label>
                                    <div className="input-with-icon-wrapper">
                                        <Lock size={18} className="input-icon-left" />
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            className="premium-input"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="••••••"
                                            required
                                        />
                                    </div>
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
                                {loading ? 'Creating Account...' : 'Get Started Now'}
                            </button>
                        </form>

                        <div className="toggle-text">
                            Already have an account? <Link to="/login" className="toggle-link">Sign In</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
