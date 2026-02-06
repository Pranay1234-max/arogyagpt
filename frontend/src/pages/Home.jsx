import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Heart, MessageSquare, Activity, Brain } from 'lucide-react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import FeatureHighlight from '../components/FeatureHighlight';
import RemediesHighlight from '../components/RemediesHighlight';
import ProcessCards from '../components/ProcessCards';
import '../styles/landing.css';




const Home = () => {
    // Animation variants for unified scroll reveal
    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const container = useRef();

    useGSAP(() => {
        // ... (GSAP code remains same) ... 
        const tl = gsap.timeline();

        tl.from(".hero-title-line", {
            y: 80,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            delay: 0.2
        })
            .from(".orbit-core", {
                scale: 0,
                opacity: 0,
                duration: 0.8,
                ease: "back.out(1.7)"
            }, "-=0.5")
            .from(".orbit-ring", {
                scale: 0,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            }, "-=0.6");

        // Continuous rotation for rings
        gsap.to(".ring-1", {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: "none"
        });

        gsap.to(".ring-2", {
            rotation: -360,
            duration: 25,
            repeat: -1,
            ease: "none"
        });

        // Floating animation for icons
        gsap.to(".orbiting-item", {
            y: -5,
            duration: 1.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            stagger: {
                each: 0.5,
                from: "random"
            }
        });

    }, { scope: container });

    React.useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic',
            offset: 100
        });
    }, []);

    return (
        <div ref={container} className="landing-container">
            {/* Hero Section */}
            <section className="hero-section">


                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="hero-content"
                >
                    <div className="hero-badge">
                        <span className="pulse-dot"></span>
                        <span>AI-Powered Health Assistant</span>
                    </div>

                    {/* Mask Reveal Animation for Title */}
                    {/* Mask Reveal Animation for Title */}
                    <h1 className="hero-title">
                        <div className="hero-title-line">Your Personal</div>
                        <div className="hero-title-line"><span className="highlight-text">Health Companion</span></div>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 1 }}
                        className="hero-subtitle"
                    >
                        Instant analysis, home remedies, and wellness guidance at your fingertips.
                        Experience the future of natural healthcare.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="hero-buttons"
                    >
                        <Link to="/login" className="btn-primary">
                            Check Symptoms <Zap size={20} />
                        </Link>
                        <button onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} className="btn-secondary">
                            Learn More
                        </button>
                    </motion.div>
                </motion.div>

                {/* Orbiting Heart Animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="hero-image-container"
                >
                    <div className="hero-animation-container">
                        <div className="orbit-core">
                            <Heart size={48} color="#10b981" fill="#e0f2fe" strokeWidth={1.5} />
                            <div className="core-pulse"></div>
                        </div>

                        {/* Ring 1 - Inner */}
                        <div className="orbit-ring ring-1">
                            <div className="orbiting-item item-1">
                                <div className="orbit-icon-bg">
                                    <Zap size={20} color="#3b82f6" fill="#3b82f6" />
                                </div>
                            </div>
                            <div className="orbiting-item item-2">
                                <div className="orbit-icon-bg">
                                    <Activity size={20} color="#8b5cf6" />
                                </div>
                            </div>
                        </div>

                        {/* Ring 2 - Outer */}
                        <div className="orbit-ring ring-2">
                            <div className="orbiting-item item-3">
                                <div className="orbit-icon-bg">
                                    <Shield size={24} color="#f59e0b" fill="#f59e0b" />
                                </div>
                            </div>
                        </div>

                        {/* Decorative background pulse */}
                        <div className="hero-circle-bg"></div>
                    </div>
                </motion.div>

                {/* Scroll Down Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ delay: 2, duration: 1 }}
                    style={{
                        position: 'absolute',
                        bottom: '2rem',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        cursor: 'pointer',
                        zIndex: 20
                    }}
                    onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#64748b' }}>
                            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                        </svg>
                    </motion.div>
                </motion.div>
            </section>

            {/* Feature Highlight Section (Slide & Zoom) */}
            <FeatureHighlight />

            {/* Remedies Highlight Section (Reveal & Stagger) */}
            <RemediesHighlight />

            {/* Process Cards Section (Staggered Zoom) */}
            <ProcessCards />

            {/* About Section */}
            <section className="about-section" id="about">
                <div
                    data-aos="fade-up"
                    className="section-header"
                >
                    <span className="section-tag">About Us</span>
                    <h2 className="section-title">Why Choose ArogyaGPT?</h2>
                    <p className="section-subtitle">
                        We bridge the gap between traditional home remedies and modern AI technology.
                    </p>
                </div>

                <div className="about-grid">
                    <div data-aos="fade-up" data-aos-delay="100" className="about-card">
                        <div className="about-icon-container">
                            <Heart size={32} color="#10b981" />
                        </div>
                        <h3>Natural First</h3>
                        <p>We prioritize safe, kitchen-based remedies for mild symptoms before suggesting medication.</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="200" className="about-card">
                        <div className="about-icon-container">
                            <Zap size={32} color="#3b82f6" />
                        </div>
                        <h3>Instant Analysis</h3>
                        <p>Our advanced AI analyzes your symptoms in seconds to provide immediate guidance.</p>
                    </div>
                    <div data-aos="fade-up" data-aos-delay="300" className="about-card">
                        <div className="about-icon-container">
                            <Shield size={32} color="#8b5cf6" />
                        </div>
                        <h3>Privacy Focused</h3>
                        <p>Your health data is private. Use our guest mode for complete anonymity.</p>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <div className="cta-section">
                <div
                    data-aos="zoom-in"
                    className="cta-content"
                >
                    <h2>Ready to prioritize your health?</h2>
                    <p>Ask your first question now.</p>
                    <button onClick={() => window.location.href = '/login'} className="btn-primary" style={{ margin: '0 auto', fontSize: '1.2rem', padding: '1rem 2.5rem' }}>
                        <MessageSquare size={24} /> Start Free Chat
                    </button>
                </div>
            </div>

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
