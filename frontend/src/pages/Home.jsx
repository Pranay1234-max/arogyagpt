import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Heart, MessageSquare, Activity, CheckCircle, Star } from 'lucide-react';
import '../styles/landing.css';
import heroImage from '../assets/hero_robot.png';

const Home = () => {
    useEffect(() => {
        const revealElements = document.querySelectorAll('.reveal');

        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        };

        const observer = new IntersectionObserver(revealCallback, {
            threshold: 0.15
        });

        revealElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="landing-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Your Smart Health <br />
                        <span className="typing-wrapper">
                            <span className="gradient-text typing-text">Assistant</span>
                        </span>
                    </h1>
                    <h2 className="hero-subtitle">Anytime, Anywhere</h2>
                    <p className="hero-description">
                        Experience the future of healthcare with ArogyaGPT.
                        Ask symptoms, get natural home remedies, and find the right medical advice instantly.
                        Your personal AI health companion is just a click away.
                    </p>

                    <div className="hero-buttons">
                        <button onClick={() => window.location.href = '/chat'} className="btn-primary btn-pulse">
                            <MessageSquare size={20} /> Start Chat
                        </button>
                        <Link to="/login" className="btn-outline">
                            Login / Register
                        </Link>
                    </div>

                    <div className="features-grid">
                        <div className="feature-item reveal reveal-delay-1">
                            <Shield className="feature-icon" />
                            <span className="feature-text">Secure & Private</span>
                        </div>
                        <div className="feature-item reveal reveal-delay-2">
                            <Zap className="feature-icon" />
                            <span className="feature-text">Instant AI Responses</span>
                        </div>
                        <div className="feature-item reveal reveal-delay-3">
                            <Heart className="feature-icon" />
                            <span className="feature-text">Personalized Care</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image / Graphic */}
                <div className="hero-image-container">
                    <div className="hero-circle-bg"></div>

                    {/* Main 3D Character */}
                    <img
                        src={heroImage}
                        alt="ArogyaGPT Robot"
                        className="hero-image-img"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x600/10b981/ffffff?text=3D+Robot"; // Fallback
                        }}
                    />

                    {/* Floating Badges */}
                    <div className="floating-badge" style={{ top: '10%', right: '0%', animationDelay: '0s' }}>
                        <div className="badge-icon-bg" style={{ background: '#ecfdf5' }}>
                            <Activity size={18} color="#10b981" />
                        </div>
                        <div className="badge-text">
                            <span className="badge-title">Health Score</span>
                            <span className="badge-value">98%</span>
                        </div>
                    </div>

                    <div className="floating-badge" style={{ bottom: '15%', left: '-5%', animationDelay: '1.5s' }}>
                        <div className="badge-icon-bg" style={{ background: '#eff6ff' }}>
                            <CheckCircle size={18} color="#3b82f6" />
                        </div>
                        <div className="badge-text">
                            <span className="badge-title">Analysis</span>
                            <span className="badge-value">Complete</span>
                        </div>
                    </div>

                    <div className="floating-badge" style={{ top: '40%', right: '-10%', animationDelay: '2.5s' }}>
                        <div className="badge-icon-bg" style={{ background: '#fffbeb' }}>
                            <Star size={18} color="#f59e0b" />
                        </div>
                        <div className="badge-text">
                            <span className="badge-title">Rating</span>
                            <span className="badge-value">4.9/5</span>
                        </div>
                    </div>
                </div>

                {/* Scroll Down Indicator */}
                <div style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    cursor: 'pointer',
                    animation: 'bounce 2s infinite',
                    opacity: 0.7,
                    zIndex: 20
                }} onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#64748b' }}>
                        <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                    </svg>
                </div>
            </section>

            {/* About Section */}
            < section className="about-section" id="about" >
                <div className="section-header">
                    <span className="section-tag">About Us</span>
                    <h2 className="section-title">Why Choose ArogyaGPT?</h2>
                    <p className="section-subtitle">
                        We bridge the gap between traditional home remedies and modern AI technology.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-card reveal">
                        <div className="about-icon-container">
                            <Heart size={32} color="#10b981" />
                        </div>
                        <h3>Natural First</h3>
                        <p>We prioritize safe, kitchen-based remedies for mild symptoms before suggesting medication.</p>
                    </div>
                    <div className="about-card reveal reveal-delay-2">
                        <div className="about-icon-container">
                            <Zap size={32} color="#3b82f6" />
                        </div>
                        <h3>Instant Analysis</h3>
                        <p>Our advanced AI analyzes your symptoms in seconds to provide immediate guidance.</p>
                    </div>
                    <div className="about-card reveal reveal-delay-4">
                        <div className="about-icon-container">
                            <Shield size={32} color="#8b5cf6" />
                        </div>
                        <h3>Privacy Focused</h3>
                        <p>Your health data is private. Use our guest mode for complete anonymity.</p>
                    </div>
                </div>

                <div className="how-it-works">
                    <h3 className="sub-section-title">How It Works</h3>
                    <div className="steps-container">
                        <div className="step-item reveal">
                            <div className="step-number">1</div>
                            <h4>Describe Symptoms</h4>
                            <p>Tell the AI how you are feeling in plain language.</p>
                        </div>
                        <div className="step-divider"></div>
                        <div className="step-item reveal reveal-delay-2">
                            <div className="step-number">2</div>
                            <h4>Get Analysis</h4>
                            <p>AI identifies potential causes and severity levels.</p>
                        </div>
                        <div className="step-divider"></div>
                        <div className="step-item reveal reveal-delay-4">
                            <div className="step-number">3</div>
                            <h4>Receive Remedy</h4>
                            <p>Get step-by-step natural home remedies instantly.</p>
                        </div>
                    </div>
                </div>

                {/* Call to Action Section */}
                <div className="cta-section">
                    <div className="cta-content">
                        <h2>Ready to prioritize your health?</h2>
                        <p>Ask your first question now. No login required for guest access.</p>
                        <button onClick={() => window.location.href = '/chat'} className="btn-primary" style={{ margin: '0 auto', fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                            <MessageSquare size={24} /> Start Free Chat
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="site-footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Heart size={24} fill="#10b981" color="#10b981" /> ArogyaGPT
                        </h4>
                        <p>Empowering you with AI-driven health insights and traditional wisdom for a healthier life.</p>
                    </div>

                    <div className="footer-links">
                        <h5>Quick Links</h5>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/chat">Chat Now</Link></li>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/register">Register</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h5>Connect</h5>
                        <div className="social-links">
                            <div className="social-icon"><MessageSquare size={18} /></div>
                            <div className="social-icon"><Zap size={18} /></div>
                            <div className="social-icon"><Shield size={18} /></div>
                        </div>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; {new Date().getFullYear()} ArogyaGPT. All rights reserved.</p>
                </div>
            </footer>
        </div >
    );
};

export default Home;
