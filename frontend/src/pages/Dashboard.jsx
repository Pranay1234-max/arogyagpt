
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Heart, Droplets, Moon, TrendingUp, Calendar, AlertCircle, ChevronRight, User } from 'lucide-react';
import AuthService from '../services/authService';
import ChatService from '../services/chatService';
import { Link } from 'react-router-dom';
import '../styles/auth_premium.css'; // Reuse premium styles for cards

// Mock Data for Charts
const healthData = [
    { name: 'Mon', wellness: 65, weight: 70 },
    { name: 'Tue', wellness: 70, weight: 69.8 },
    { name: 'Wed', wellness: 68, weight: 69.5 },
    { name: 'Thu', wellness: 75, weight: 69.2 },
    { name: 'Fri', wellness: 82, weight: 69.0 },
    { name: 'Sat', wellness: 78, weight: 68.8 },
    { name: 'Sun', wellness: 85, weight: 68.5 },
];

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [wellnessScore, setWellnessScore] = useState(0);

    useEffect(() => {
        const currentUser = AuthService.getCurrentUser();
        setUser(currentUser);

        const fetchData = async () => {
            if (currentUser) {
                try {
                    const chatHistory = await ChatService.getHistory();
                    setHistory(chatHistory.slice(0, 5)); // Get last 5 interactions
                } catch (error) {
                    console.error("Failed to load history", error);
                }
            }
            setLoading(false);

            // Animate Wellness Score
            let start = 0;
            const end = 85;
            const duration = 2000;
            const startTime = performance.now();

            const animateScore = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic
                const ease = 1 - Math.pow(1 - progress, 3);

                setWellnessScore(Math.floor(start + (end - start) * ease));

                if (progress < 1) {
                    requestAnimationFrame(animateScore);
                }
            };
            requestAnimationFrame(animateScore);
        };

        fetchData();
    }, []);

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div className="dashboard-container mobile-padded" style={{ background: '#f8fafc', minHeight: '100vh', paddingBottom: '3rem' }}>
            {/* Header Section */}
            <div className="dashboard-header" style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                padding: '120px 2rem 6rem 2rem',
                color: 'white',
                borderBottomLeftRadius: '30px',
                borderBottomRightRadius: '30px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="blobs-container">
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                </div>

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div className="header-content">
                        <motion.h1
                            initial={{ x: -30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}
                        >
                            Hello, {user?.fullName?.split(' ')[0] || 'Guest'}! 👋
                        </motion.h1>
                        <motion.p
                            initial={{ x: -30, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            style={{ fontSize: '1.1rem', opacity: 0.9 }}
                        >
                            Here's your daily health overview. You're doing great!
                        </motion.p>
                    </div>

                    {/* Wellness Score Gauge */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="wellness-gauge"
                        style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)',
                            padding: '1.5rem',
                            borderRadius: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.5rem',
                            marginTop: '2rem',
                            border: '1px solid rgba(255,255,255,0.3)'
                        }}
                    >
                        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                            <svg viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
                                <path
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.3)"
                                    strokeWidth="4"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: wellnessScore / 100 }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="#fff"
                                    strokeWidth="4"
                                    strokeDasharray="100, 100"
                                />
                            </svg>
                            <div style={{
                                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                                fontSize: '1.5rem', fontWeight: 'bold'
                            }}>
                                {wellnessScore}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Wellness Score</div>
                            <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>Top 15% of users</div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="dashboard-content max-w-7xl mx-auto mobile-padded"
                style={{
                    maxWidth: '1200px',
                    margin: '-4rem auto 0',
                    padding: '0 2rem',
                    position: 'relative',
                    zIndex: 20,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}
            >
                {/* Quick Stats Grid */}
                <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>

                    <motion.div variants={itemVariants} className="stat-card" style={statCardStyle}>
                        <div className="icon-box" style={{ ...iconBoxStyle, background: '#fee2e2', color: '#ef4444' }}>
                            <Heart size={24} />
                        </div>
                        <div>
                            <p style={labelStyle}>Heart Rate</p>
                            <h3 style={valueStyle}>72 <span style={unitStyle}>bpm</span></h3>
                        </div>
                        <div style={{ ...trendStyle, color: '#10b981' }}>
                            <TrendingUp size={16} /> +2%
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="stat-card" style={statCardStyle}>
                        <div className="icon-box" style={{ ...iconBoxStyle, background: '#e0f2fe', color: '#0ea5e9' }}>
                            <Droplets size={24} />
                        </div>
                        <div>
                            <p style={labelStyle}>Hydration</p>
                            <h3 style={valueStyle}>1.2 <span style={unitStyle}>L</span></h3>
                        </div>
                        <div style={{ ...trendStyle, color: '#f59e0b' }}>
                            <AlertCircle size={16} /> -10%
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="stat-card" style={statCardStyle}>
                        <div className="icon-box" style={{ ...iconBoxStyle, background: '#f3e8ff', color: '#a855f7' }}>
                            <Moon size={24} />
                        </div>
                        <div>
                            <p style={labelStyle}>Sleep</p>
                            <h3 style={valueStyle}>7h 20m</h3>
                        </div>
                        <div style={{ ...trendStyle, color: '#10b981' }}>
                            <TrendingUp size={16} /> +5%
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="stat-card" style={statCardStyle}>
                        <div className="icon-box" style={{ ...iconBoxStyle, background: '#dcfce7', color: '#22c55e' }}>
                            <Activity size={24} />
                        </div>
                        <div>
                            <p style={labelStyle}>Steps</p>
                            <h3 style={valueStyle}>8,432</h3>
                        </div>
                        <div style={{ ...trendStyle, color: '#10b981' }}>
                            <TrendingUp size={16} /> +12%
                        </div>
                    </motion.div>

                    {/* Feature Card: Body Map */}
                    <motion.div variants={itemVariants} className="stat-card" style={{ ...statCardStyle, gridColumn: 'span 2', background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: 'white' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ ...iconBoxStyle, background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                                    <User size={24} />
                                </div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Symptom Checker</h3>
                                <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Interactive Body Map for precise diagnosis.</p>
                            </div>
                            <Link to="/symptom-checker" style={{
                                marginTop: '1.5rem', padding: '0.8rem 1.5rem', background: 'white', color: '#2563eb',
                                borderRadius: '12px', fontWeight: '700', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', width: 'fit-content'
                            }}>
                                Check Now <ChevronRight size={18} />
                            </Link>
                        </div>
                        <div style={{ opacity: 0.2 }}>
                            <User size={120} />
                        </div>
                    </motion.div>
                </div>

                {/* Main Content Grid: Charts & History */}
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginTop: '1rem', width: '100%', gridColumn: '1 / -1' }}>

                    {/* Charts Section */}
                    <motion.div variants={itemVariants} className="chart-container" style={{
                        background: 'white', padding: '1.5rem', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1e293b' }}>Health Trends</h3>
                            <select style={{ padding: '0.5rem', borderRadius: '10px', border: '1px solid #e2e8f0', color: '#64748b' }}>
                                <option>Weekly</option>
                                <option>Monthly</option>
                            </select>
                        </div>

                        <div style={{ height: '300px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={healthData}>
                                    <defs>
                                        <linearGradient id="colorWellness" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                    <Tooltip
                                        contentStyle={{ background: '#fff', border: 'none', borderRadius: '10px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                        itemStyle={{ color: '#1e293b' }}
                                    />
                                    <Area type="monotone" dataKey="wellness" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorWellness)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Recent History Section */}
                    <motion.div variants={itemVariants} className="history-container" style={{
                        background: 'white', padding: '1.5rem', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                        display: 'flex', flexDirection: 'column'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1e293b' }}>Recent Activity</h3>
                            <Link to="/history" style={{ color: '#10b981', fontSize: '0.9rem', fontWeight: '600', textDecoration: 'none' }}>View All</Link>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                            {history.length > 0 ? (
                                history.map((item) => (
                                    <div key={item.chatId} style={{
                                        display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem',
                                        background: '#f8fafc', borderRadius: '12px', transition: 'all 0.3s ease',
                                        cursor: 'pointer'
                                    }}
                                        className="history-item-hover"
                                    >
                                        <div style={{
                                            width: '40px', height: '40px', borderRadius: '50%', background: '#e0f2fe',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0ea5e9'
                                        }}>
                                            <Calendar size={18} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#334155', marginBottom: '0.2rem' }}>
                                                {item.userMessage.length > 30 ? item.userMessage.substring(0, 30) + '...' : item.userMessage}
                                            </p>
                                            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                                                {new Date().toLocaleDateString()}
                                            </p>
                                        </div>
                                        <ChevronRight size={16} color="#cbd5e1" />
                                    </div>
                                ))
                            ) : (
                                <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#94a3b8' }}>
                                    <p>No recent activity found.</p>
                                    <Link to="/chat" style={{
                                        display: 'inline-block', marginTop: '1rem', padding: '0.5rem 1rem',
                                        background: '#10b981', color: 'white', borderRadius: '8px',
                                        textDecoration: 'none', fontSize: '0.9rem'
                                    }}>Start a Checkup</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Action Bar */}
                <motion.div variants={itemVariants} style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                    <div style={{
                        background: 'linear-gradient(to right, #1e293b, #0f172a)',
                        borderRadius: '20px',
                        padding: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        color: 'white',
                        flexWrap: 'wrap',
                        gap: '1rem'
                    }}>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Ready for a checkup?</h3>
                            <p style={{ opacity: 0.8 }}>Our AI is ready to analyze your symptoms instantly.</p>
                        </div>
                        <Link to="/chat" className="btn-primary" style={{
                            padding: '1rem 2rem', background: '#10b981', color: 'white', borderRadius: '12px',
                            fontWeight: '600', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem',
                            border: 'none', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)', transition: 'transform 0.2s'
                        }}>
                            <Activity size={20} /> Start New Assessment
                        </Link>
                    </div>
                </motion.div>

            </motion.div>
        </div>
    );
};

// Styles
const statCardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '20px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    minWidth: '200px'
};

const iconBoxStyle = {
    width: '50px',
    height: '50px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem'
};

const labelStyle = {
    color: '#64748b',
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: '0.3rem'
};

const valueStyle = {
    color: '#1e293b',
    fontSize: '1.8rem',
    fontWeight: '800'
};

const unitStyle = {
    fontSize: '1rem',
    color: '#94a3b8',
    fontWeight: '600'
};

const trendStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.8rem',
    fontWeight: '700',
    padding: '4px 8px',
    borderRadius: '20px',
    background: '#f1f5f9',
    height: 'fit-content'
};

export default Dashboard;
