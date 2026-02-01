import React, { useState, useEffect } from 'react';
import ChatService from '../services/chatService';
import ReactMarkdown from 'react-markdown';
import '../styles/chat.css';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await ChatService.getHistory();
            // Reverse to show newest first if backend doesn't sort
            setHistory(data.reverse());
        } catch (err) {
            console.error("Failed to fetch history", err);
            setError("Could not load history. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="chat-container">Loading history...</div>;

    return (
        <div className="chat-container" style={{ height: 'auto', minHeight: '80vh', paddingBottom: '2rem' }}>
            <header className="chat-header">
                <h2>Your Consultation History</h2>
            </header>

            <div className="chat-box" style={{ background: '#f7fafc', backgroundImage: 'none' }}>
                {error && <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>}

                {history.length === 0 && !error && (
                    <div style={{ textAlign: 'center', color: '#718096', marginTop: '2rem' }}>
                        No history found. Start a chat to see it here!
                    </div>
                )}

                {history.map((item) => (
                    <div key={item.chatId} style={styles.historyCard}>
                        <div style={styles.dateHeader}>
                            {new Date(item.createdAt).toLocaleString()}
                        </div>

                        {/* User Question */}
                        <div className="message-wrapper user" style={{ width: '100%', maxWidth: '100%' }}>
                            <div className="message-bubble" style={{ backgroundColor: '#dcf8c6', alignSelf: 'flex-end', marginLeft: 'auto' }}>
                                <strong>You:</strong> {item.userMessage}
                            </div>
                        </div>

                        {/* AI Response */}
                        <div className="message-wrapper bot" style={{ width: '100%', maxWidth: '100%', marginTop: '0.5rem' }}>
                            <div className={`message-bubble ${item.severityLevel === 'HIGH' ? 'severity-high' : ''}`}
                                style={{ backgroundColor: 'white', width: '100%' }}>

                                {item.severityLevel && item.severityLevel !== 'LOW' && (
                                    <div className={`severity-badge ${item.severityLevel}`}>
                                        {item.severityLevel} SEVERITY
                                    </div>
                                )}

                                <div className="markdown-content">
                                    <ReactMarkdown>{item.aiResponse}</ReactMarkdown>
                                </div>
                            </div>
                        </div>
                        <hr style={{ margin: '1.5rem 0', border: '0', borderTop: '1px solid #e2e8f0' }} />
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    historyCard: {
        backgroundColor: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
    },
    dateHeader: {
        fontSize: '0.8rem',
        color: '#718096',
        textAlign: 'center',
        marginBottom: '0.5rem'
    }
};

export default History;
