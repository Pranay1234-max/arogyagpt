import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/authService';
import ChatService from '../services/chatService';
import { User, Mail, Calendar, ArrowLeft, MessageSquare, Calendar as CalendarIcon, Shield, Download, X, Printer, LogOut } from 'lucide-react';
import '../styles/profile.css';
import html2pdf from 'html2pdf.js';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showReportModal, setShowReportModal] = useState(false);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    useEffect(() => {
        const currentUser = AuthService.getCurrentUser();
        if (!currentUser) {
            navigate('/login');
            return;
        }
        setUser(currentUser);
        fetchHistory();
    }, [navigate]);

    const fetchHistory = async () => {
        try {
            const data = await ChatService.getHistory();
            setHistory(data.reverse()); // Newest first
        } catch (error) {
            console.error("Failed to fetch history", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        AuthService.logout();
        navigate('/');
    };

    const generatePDF = () => {
        setIsGeneratingPdf(true);
        const element = document.getElementById('report-content'); // Now inside the modal
        const opt = {
            margin: [10, 10, 10, 10], // top, left, bottom, right
            filename: `ArogyaGPT_Report_${user?.fullName?.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            setIsGeneratingPdf(false);
            // Optional: Close modal after download
            // setShowReportModal(false);
        }).catch(err => {
            console.error("PDF Generation failed", err);
            setIsGeneratingPdf(false);
        });
    };

    const getSeverityClass = (severity) => {
        if (!severity) return 'mild'; // Default
        const s = severity.toLowerCase();
        if (s.includes('high')) return 'high';
        if (s.includes('medium')) return 'medium';
        return 'mild';
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
            ', ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    // Calculate Stats
    const totalChats = history.length;
    const thisMonthChats = history.filter(h => {
        const d = new Date(h.createdAt);
        const now = new Date();
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;

    // Mock Health Score
    const highSeverityCount = history.filter(h => h.severityLevel === 'HIGH').length;
    const healthScore = Math.max(70, 100 - (highSeverityCount * 5));

    if (loading) return (
        <div className="profile-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
            <div className="loader"></div> Loading...
        </div>
    );

    return (
        <>
            <div className={`profile-container ${showReportModal ? 'blur-background' : ''}`}>
                {/* Header */}
                <div className="profile-header">
                    <Link to="/chat" className="back-link">
                        <ArrowLeft size={20} /> Back to Chat
                    </Link>

                    <div className="profile-avatar-large">
                        <User size={64} />
                    </div>

                    <div className="profile-info">
                        <h1>{user?.fullName || 'User'}</h1>
                        <div className="profile-meta">
                            <span><Mail size={16} /> {user?.email}</span>
                            <span><Calendar size={16} /> Joined Jan 2026</span>
                        </div>
                    </div>
                </div>

                <div className="stats-container">
                    <div className="stat-card">
                        <div className="stat-icon blue"><MessageSquare size={32} /></div>
                        <div className="stat-info">
                            <h2 className="stat-value">{totalChats}</h2>
                            <span className="stat-label">Total Consultations</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon purple"><CalendarIcon size={32} /></div>
                        <div className="stat-info">
                            <h2 className="stat-value">{thisMonthChats}</h2>
                            <span className="stat-label">Consultations This Month</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon green"><Shield size={32} /></div>
                        <div className="stat-info">
                            <h2 className="stat-value">{healthScore}%</h2>
                            <span className="stat-label">Overall Health Score</span>
                        </div>
                    </div>
                </div>

                {/* History Section */}
                <div className="history-section-profile">
                    <div className="history-header">
                        <h2>Health Timeline</h2>
                        <button className="download-report-btn" onClick={() => setShowReportModal(true)}>
                            <Printer size={18} /> Generate Health Report
                        </button>
                    </div>

                    <div className="timeline" id="history-timeline">
                        {history.map((item, index) => (
                            <div key={item.chatId} className="timeline-item">
                                <div className={`timeline-dot ${index === 0 ? 'recent' : ''}`}></div>
                                <div className="timeline-content">
                                    <h3>{item.userMessage.length > 80 ? item.userMessage.substring(0, 80) + '...' : item.userMessage}</h3>
                                    <span className="timeline-date">{formatDate(item.createdAt)}</span>

                                    <div className="timeline-footer">
                                        <span className="msg-count">
                                            <MessageSquare size={14} /> 2 messages
                                        </span>
                                        <span className={`severity-pill ${getSeverityClass(item.severityLevel)}`}>
                                            {item.severityLevel || 'General'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {history.length === 0 && (
                            <p style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', width: '100%' }}>No consultation history available.</p>
                        )}
                    </div>

                    <div className="logout-container">
                        <button className="logout-btn-outline" onClick={handleLogout}>
                            <LogOut size={16} style={{ marginRight: '8px' }} /> Logout from ArogyaGPT
                        </button>
                    </div>
                </div>
            </div>

            {/* Report Preview Modal (Prevents Blank PDF) */}
            {showReportModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Report Preview</h3>
                            <button className="close-btn" onClick={() => setShowReportModal(false)}><X size={24} /></button>
                        </div>

                        <div className="modal-body">
                            {/* This div is exactly what gets printed */}
                            <div id="report-content" className="report-preview">
                                {/* Report Header */}
                                <div style={{ borderBottom: '3px solid #059669', paddingBottom: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h1 style={{ color: '#059669', margin: 0, fontSize: '28px', fontWeight: '800' }}>ArogyaGPT</h1>
                                        <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>AI-Powered Health Assessment Report</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <h2 style={{ margin: '0 0 5px 0', fontSize: '18px', color: '#1e293b' }}>{user?.fullName}</h2>
                                        <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Generated on: {new Date().toLocaleDateString()}</p>
                                    </div>
                                </div>

                                {/* Patient Summary */}
                                <div style={{ marginBottom: '40px', padding: '20px', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #dcfce7' }}>
                                    <h3 style={{ marginTop: 0, color: '#166534', fontSize: '16px', textTransform: 'uppercase', marginBottom: '15px' }}>Patient Health Summary</h3>
                                    <div style={{ display: 'flex', gap: '40px' }}>
                                        <div>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#64748b' }}>TOTAL CONSULTATIONS</p>
                                            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#1e293b' }}>{totalChats}</p>
                                        </div>
                                        <div>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#64748b' }}>HEALTH SCORE</p>
                                            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>{healthScore}/100</p>
                                        </div>
                                        <div>
                                            <p style={{ margin: '0 0 5px 0', fontSize: '12px', color: '#64748b' }}>ACCOUNT STATUS</p>
                                            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#1d4ed8' }}>Active</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Consultation Table */}
                                <h3 style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '10px', marginBottom: '20px', color: '#0f172a' }}>Consultation History</h3>

                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                                    <thead>
                                        <tr style={{ background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
                                            <th style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', width: '20%' }}>DATE</th>
                                            <th style={{ padding: '12px', borderBottom: '1px solid #e2e8f0' }}>SYMPTOM / INQUIRY</th>
                                            <th style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', width: '15%', textAlign: 'center' }}>SEVERITY</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.map((item) => (
                                            <tr key={item.chatId}>
                                                <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', verticalAlign: 'top', color: '#64748b' }}>
                                                    {new Date(item.createdAt).toLocaleDateString()}
                                                </td>
                                                <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', verticalAlign: 'top', color: '#334155', fontWeight: '500' }}>
                                                    {item.userMessage}
                                                </td>
                                                <td style={{ padding: '12px', borderBottom: '1px solid #e2e8f0', verticalAlign: 'top', textAlign: 'center' }}>
                                                    <span style={{
                                                        padding: '4px 8px',
                                                        borderRadius: '20px',
                                                        fontSize: '11px',
                                                        fontWeight: 'bold',
                                                        background: item.severityLevel === 'HIGH' ? '#fee2e2' : item.severityLevel === 'MEDIUM' ? '#ffedd5' : '#dcfce7',
                                                        color: item.severityLevel === 'HIGH' ? '#ef4444' : item.severityLevel === 'MEDIUM' ? '#c2410c' : '#15803d',
                                                        border: `1px solid ${item.severityLevel === 'HIGH' ? '#fecaca' : item.severityLevel === 'MEDIUM' ? '#fed7aa' : '#bbf7d0'}`
                                                    }}>
                                                        {item.severityLevel || 'GENERAL'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <div style={{ marginTop: '60px', textAlign: 'center', color: '#94a3b8', fontSize: '11px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                                    <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>Generated by ArogyaGPT AI</p>
                                    <p style={{ margin: 0 }}>This report is an automated summary of your interactions and is not a substitute for professional medical advice.</p>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn-secondary" onClick={() => setShowReportModal(false)}>Cancel</button>
                            <button className="download-report-btn" onClick={generatePDF} disabled={isGeneratingPdf}>
                                {isGeneratingPdf ? 'Generating...' : <><Download size={18} /> Download PDF</>}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Profile;
