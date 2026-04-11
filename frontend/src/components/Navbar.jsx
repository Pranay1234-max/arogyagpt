import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Brain, Activity } from 'lucide-react';
import AuthService from '../services/authService';

const LogoIcon = () => (
    <div style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loader-logo-wrapper" style={{ transform: 'scale(0.3)', transformOrigin: 'center', margin: 0 }}>
            <div className="loader-ring"></div>
            <Heart size={48} fill="#10b981" color="#10b981" className="loader-heart" />
            <div className="loader-satellite loader-brain">
                <Brain size={16} color="#3b82f6" />
            </div>
            <div className="loader-satellite loader-pulse">
                <Activity size={16} color="#10b981" />
            </div>
        </div>
    </div>
);

const Navbar = () => {
    const navigate = useNavigate();
    const isAuthenticated = AuthService.isAuthenticated();

    const handleLogout = () => {
        AuthService.logout();
        navigate('/');
    };

    return (
        <nav style={styles.navbar}>
            <div className="container" style={styles.container}>
                <div style={styles.brand}>
                    <Link to="/" style={{ ...styles.logoLink, display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <LogoIcon />
                        <span>ArogyaGPT</span>
                    </Link>
                </div>

                <div style={styles.menu}>
                    {isAuthenticated ? (
                        <>
                            <Link to="/chat" style={styles.link}>Chat</Link>
                            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
                            <Link to="/community" style={styles.link}>Community</Link>
                            <Link to="/history" style={styles.link}>History</Link>
                            <button onClick={handleLogout} style={styles.logoutBtn}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <div style={styles.authLinks}>
                            <Link to="/login" style={styles.link}>Login</Link>
                            <Link to="/register" style={styles.registerBtn}>Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

const styles = {
    navbar: {
        backgroundColor: '#ffffff',
        height: '70px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    brand: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#008080',
    },
    logoLink: {
        textDecoration: 'none',
        color: '#008080',
    },
    menu: {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
    },
    link: {
        textDecoration: 'none',
        color: '#2c3e50',
        fontWeight: '500',
        transition: 'color 0.3s',
    },
    registerBtn: {
        textDecoration: 'none',
        padding: '0.5rem 1rem',
        backgroundColor: '#008080',
        color: 'white',
        borderRadius: '20px',
        fontWeight: '500',
        transition: 'background 0.3s',
    },
    logoutBtn: {
        background: 'transparent',
        border: '1px solid #e74c3c',
        color: '#e74c3c',
        padding: '0.4rem 1rem',
        borderRadius: '20px',
        fontWeight: '500',
        transition: 'all 0.3s',
    },
    authLinks: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
    }
};

export default Navbar;
