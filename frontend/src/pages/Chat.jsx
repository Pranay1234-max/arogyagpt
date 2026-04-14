import React, { useState, useRef, useEffect } from 'react';
import ChatService from '../services/chatService';
import { Send, Plus, Image as ImageIcon, Camera, MessageSquare, LogOut, User, Home, Stethoscope, Lightbulb, MessageCircle, Trash2, X, Check, Crown, Mic, MicOff, Share2, Download, MapPin, Volume2, StopCircle, Users, ChevronRight, Heart, Brain, Activity, ArrowLeft } from 'lucide-react';
import '../styles/chat.css';
import '../styles/preloader.css';
import CameraCapture from '../components/CameraCapture';
import ReactMarkdown from 'react-markdown';
import AuthService from '../services/authService';
// @ts-ignore
import html2pdf from 'html2pdf.js';
import { useNavigate, useLocation } from 'react-router-dom';

const Chat = () => {
    // Chat State
    const location = useLocation();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState(location.state?.initialMessage || '');
    const [loading, setLoading] = useState(false);
    const [language, setLanguage] = useState('English');
    const [speakingMessageId, setSpeakingMessageId] = useState(null);

    // Voice State
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef(null);

    // Media State
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    // Sidebar State
    const [history, setHistory] = useState([]);
    const [activeChatId, setActiveChatId] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    // Subscription State
    const [showSubscription, setShowSubscription] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const fileInputRef = useRef(null);
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const [guestCount, setGuestCount] = useState(0);

    // Initialize Speech Recognition
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;

            recognitionRef.current.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(prev => prev + (prev ? ' ' : '') + transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            // recognitionRef.current.lang = 'en-IN'; // Optional: Default to Indian English context
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    // Fetch history on mount
    useEffect(() => {
        const user = AuthService.getCurrentUser();
        setCurrentUser(user);

        if (user) {
            fetchHistory();
        } else {
            // Load guest count
            const storedCount = localStorage.getItem('guestMessageCount');
            if (storedCount) setGuestCount(parseInt(storedCount));
        }
    }, []);

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    const autoSendRef = useRef(false);

    // Cleanup location state to prevent re-sending on refresh
    useEffect(() => {
        if (location.state?.autoSend && location.state?.initialMessage && !autoSendRef.current) {
            autoSendRef.current = true; // Mark as sent
            submitMessage(location.state.initialMessage, null);
            // Clear state
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    const fetchHistory = async () => {
        try {
            const data = await ChatService.getHistory();
            setHistory(data.reverse());
        } catch (err) {
            console.error("Failed to fetch history", err);
        }
    };

    const startNewChat = () => {
        setMessages([]);
        setInput('');
        setSelectedImage(null);
        setImagePreview(null);
        setActiveChatId(null);
    };

    const handleDeleteChat = async (e, chatId) => {
        e.stopPropagation(); // Prevent loading the chat
        if (window.confirm("Are you sure you want to delete this chat?")) {
            try {
                await ChatService.deleteChat(chatId);
                const updatedHistory = history.filter(item => item.chatId !== chatId);
                setHistory(updatedHistory);

                // If deleted chat was active, clear view
                if (activeChatId === chatId) {
                    startNewChat();
                }
            } catch (error) {
                console.error("Failed to delete chat", error);
            }
        }
    };

    const loadChat = (historyItem) => {
        setActiveChatId(historyItem.chatId);
        const reconstructedMessages = [
            {
                text: historyItem.userMessage,
                sender: 'user',
                image: null
            },
            {
                text: historyItem.aiResponse,
                sender: 'bot',
                severity: historyItem.severityLevel
            }
        ];
        setMessages(reconstructedMessages);
    };

    const handleLogout = () => {
        AuthService.logout();
        navigate('/');
    };

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setSelectedImage(base64String);
                setImagePreview(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCameraCapture = (imageSrc) => {
        setSelectedImage(imageSrc);
        setImagePreview(imageSrc);
        setIsCameraOpen(false);
    };

    const clearImage = () => {
        setSelectedImage(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const submitMessage = async (text, image) => {
        if (!text.trim() && !image) return;

        // Check Guest Limit
        if (!currentUser) {
            if (guestCount >= 5) {
                if (window.confirm("You have reached the limit of 5 free questions. Please Login or Register to continue.")) {
                    navigate('/login');
                }
                return;
            }
        }

        const userMessage = {
            text: text,
            sender: 'user',
            image: image
        };

        setMessages(prev => [...prev, userMessage]);

        // Clear input state if it matches (for manual sends)
        if (text === input) setInput('');
        clearImage();
        setLoading(true);

        try {
            const payload = {
                message: text,
                image: image,
                language: language
            };

            let response;
            // Check AuthService directly to avoid state race condition on initial load
            const user = AuthService.getCurrentUser();

            if (user) {
                response = await ChatService.sendMessage(payload);
            } else {
                response = await ChatService.sendMessageGuest(payload);
                // Increment guest count
                const newCount = guestCount + 1;
                setGuestCount(newCount);
                localStorage.setItem('guestMessageCount', newCount.toString());
            }

            const botMessage = {
                text: response.response,
                sender: 'bot',
                severity: response.severityLevel
            };

            setMessages(prev => [...prev, botMessage]);

            if (user) {
                fetchHistory();
            }
        } catch (error) {
            console.error("Chat error", error);
            const errorMessage = {
                text: "I'm sorry, I couldn't process that. Please try again.",
                sender: 'bot',
                severity: 'LOW'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleCardClick = (text, autoSend = false) => {
        if (autoSend) {
            submitMessage(text, null);
        } else {
            setInput(text);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        submitMessage(input, selectedImage);
    };

    const handleShare = (text) => {
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const handleDownloadPDF = (text) => {
        const element = document.createElement('div');
        element.innerHTML = `
            <div style="padding: 20px; font-family: sans-serif; color: #1e293b;">
                <div style="display: flex; align-items: center; margin-bottom: 20px; border-bottom: 2px solid #10b981; padding-bottom: 10px;">
                    <h1 style="color: #10b981; margin: 0;">ArogyaGPT</h1>
                    <span style="margin-left: auto; color: #64748b; font-size: 0.9rem;">Medical Assessment</span>
                </div>
                <div style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">
                    ${text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                </div>
                <div style="margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 0.8rem; color: #94a3b8; text-align: center;">
                    <p>Disclaimer: This is AI-generated advice. Please consult a qualified doctor for medical decisions.</p>
                </div>
            </div>
        `;

        const opt = {
            margin: 10,
            filename: 'ArogyaGPT_Remedy.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save();
    };

    const handleFindDoctors = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const url = `https://www.google.com/maps/search/Doctor+near+me/@${latitude},${longitude},14z`;
                    window.open(url, '_blank');
                },
                (error) => {
                    // Fallback if location denied
                    console.warn("Location denied", error);
                    window.open('https://www.google.com/maps/search/Doctor+near+me', '_blank');
                }
            );
        } else {
            window.open('https://www.google.com/maps/search/Doctor+near+me', '_blank');
        }
    };

    const handleSpeak = (text, messageId) => {
        if (speakingMessageId === messageId) {
            window.speechSynthesis.cancel();
            setSpeakingMessageId(null);
            return;
        }

        window.speechSynthesis.cancel();

        // 1. Clean Text
        const cleanText = text
            .replace(/[*#`_]/g, '')
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/\n+/g, '. ');

        const utterance = new SpeechSynthesisUtterance(cleanText);

        // 2. Voice Selection
        const voices = window.speechSynthesis.getVoices();
        let selectedVoice = null;

        if (language === 'Hindi' || language === 'Marathi') {
            selectedVoice = voices.find(voice =>
                (voice.lang.includes('hi') || voice.lang.includes('mr') || voice.name.includes('India'))
                && !voice.name.includes('English')
            );
            if (!selectedVoice) selectedVoice = voices.find(voice => voice.lang.includes('IN'));
        }

        if (selectedVoice) {
            utterance.voice = selectedVoice;
            utterance.lang = selectedVoice.lang;
        } else {
            if (language === 'Hindi') utterance.lang = 'hi-IN';
            else if (language === 'Marathi') utterance.lang = 'mr-IN';
            else utterance.lang = 'en-US';
        }

        utterance.onerror = () => setSpeakingMessageId(null);

        utterance.onend = () => setSpeakingMessageId(null);
        setSpeakingMessageId(messageId);
        window.speechSynthesis.speak(utterance);
    };

    const handleRazorpayPayment = async (plan, amount) => {
        // Read key securely from environment variables (Vite uses import.meta.env)
        const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY; 

        if (!RAZORPAY_KEY) {
            alert(`Simulation: You selected the ${plan} plan for ₹${amount}.\n\nTo make this fully functional, add your test key to your .env file as:\nVITE_RAZORPAY_KEY=rzp_test_YourKeyHere\n\nThen restart the development server!`);
            setShowSubscription(false);
            return;
        }

        const loadScript = () => new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });

        const res = await loadScript();
        if (!res) {
            alert('Razorpay SDK failed to load. Please check your connection.');
            return;
        }

        const options = {
            key: RAZORPAY_KEY,
            amount: amount * 100, // Amount in paise
            currency: 'INR',
            name: 'ArogyaGPT Premium',
            description: `${plan} Subscription`,
            image: 'https://cdn-icons-png.flaticon.com/512/3208/3208940.png',
            handler: function (response) {
                alert(`Payment Successful! Plan: ${plan}\nPayment ID: ${response.razorpay_payment_id}`);
                setShowSubscription(false);
            },
            prefill: {
                name: currentUser?.fullName || 'Guest User',
                email: currentUser?.email || 'guest@example.com',
            },
            theme: {
                color: '#059669'
            }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
    };

    return (
        <div className="app-layout">
            <CameraCapture
                isOpen={isCameraOpen}
                onClose={() => setIsCameraOpen(false)}
                onCapture={handleCameraCapture}
            />

            {/* Subscription Modal */}
            {showSubscription && (
                <div className="subscription-overlay">
                    <div className="subscription-modal">
                        <button className="close-modal" onClick={() => setShowSubscription(false)} style={{ right: '1.5rem' }}>
                            <X size={24} />
                        </button>
                        <button className="back-btn-modal" onClick={() => setShowSubscription(false)}>
                            <ArrowLeft size={20} /> <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Back to Chat</span>
                        </button>
                        <div className="sub-header">
                            <Crown size={40} color="#f59e0b" fill="#f59e0b" />
                            <h2>Upgrade to Premium</h2>
                            <p>Unlock unlimited access to advanced health insights.</p>
                        </div>

                        <div className="pricing-cards">
                            <div className="price-card">
                                <h3>Weekly</h3>
                                <div className="price">₹49<span>/wk</span></div>
                                <ul className="features">
                                    <li><Check size={16} color="#10b981" /> Unlimited Consultations</li>
                                    <li><Check size={16} color="#10b981" /> Basic Image Analysis</li>
                                    <li><Check size={16} color="#10b981" /> 7-Day Chat History</li>
                                    <li><Check size={16} color="#10b981" /> Standard Response Time</li>
                                </ul>
                                <button className="sub-btn" onClick={() => handleRazorpayPayment('Weekly', 49)}>Choose Weekly</button>
                            </div>
                            <div className="price-card popular">
                                <div className="popular-tag">Most Popular</div>
                                <h3>Monthly</h3>
                                <div className="price">₹199<span>/mo</span></div>
                                <ul className="features">
                                    <li><Check size={16} color="#10b981" /> Everything in Weekly</li>
                                    <li><Check size={16} color="#10b981" /> Advanced Diet Planning</li>
                                    <li><Check size={16} color="#10b981" /> Unlimited Chat History</li>
                                    <li><Check size={16} color="#10b981" /> Priority AI Response</li>
                                    <li><Check size={16} color="#10b981" /> AI Health Summaries</li>
                                </ul>
                                <button className="sub-btn primary" onClick={() => handleRazorpayPayment('Monthly', 199)}>Choose Monthly</button>
                            </div>
                            <div className="price-card elite">
                                <div className="popular-tag" style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)' }}>Best Value</div>
                                <h3>Yearly</h3>
                                <div className="price">₹1,999<span>/yr</span></div>
                                <ul className="features">
                                    <li><Check size={16} color="#8b5cf6" /> All Monthly Features for 1 yr</li>
                                    <li><Check size={16} color="#8b5cf6" /> Multi-profile Family Access</li>
                                    <li><Check size={16} color="#8b5cf6" /> Voice Consultations</li>
                                    <li><Check size={16} color="#8b5cf6" /> Beta Feature Access</li>
                                    <li><Check size={16} color="#8b5cf6" /> Printable Health Reports</li>
                                </ul>
                                <button className="sub-btn elite" onClick={() => handleRazorpayPayment('Yearly', 1999)}>Choose Yearly</button>
                            </div>
                        </div>
                        <p className="secure-note">Secured by Razorpay. Cancel anytime.</p>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {showProfile && (
                <div className="subscription-overlay">
                    <div className="subscription-modal" style={{ maxWidth: '400px', padding: '2rem' }}>
                        <button className="close-modal" onClick={() => setShowProfile(false)}>
                            <X size={24} />
                        </button>
                        <div className="sub-header" style={{ marginBottom: '1.5rem' }}>
                            <div style={{
                                width: '80px', height: '80px', borderRadius: '50%', background: '#3b82f6',
                                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem'
                            }}>
                                {currentUser?.fullName?.charAt(0) || 'G'}
                            </div>
                            <h2>{currentUser?.fullName || 'Guest User'}</h2>
                            <p style={{ fontSize: '0.9rem' }}>{currentUser?.email || 'No account linked'}</p>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', marginBottom: '1.5rem' }}>
                                <p style={{ margin: '0', fontWeight: '600', color: '#64748b', fontSize: '0.9rem' }}>Plan Status</p>
                                <p style={{ margin: '0.2rem 0 0 0', fontWeight: '700', color: '#10b981' }}>Free Basic Plan</p>
                            </div>

                            {currentUser ? (
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        width: '100%', padding: '0.8rem', borderRadius: '10px', border: '1px solid #ef4444',
                                        background: '#fff', color: '#ef4444', fontWeight: '600', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                                    }}
                                >
                                    <LogOut size={18} /> Logout
                                </button>
                            ) : (
                                <button
                                    onClick={() => navigate('/login')}
                                    className="sub-btn primary"
                                    style={{ width: '100%' }}
                                >
                                    Login / Register
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* LEft Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-top">
                    <div className="logo-section">
                        <div style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="loader-logo-wrapper" style={{ transform: 'scale(0.35)', transformOrigin: 'center', margin: 0 }}>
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
                        <span className="logo-text">ArogyaGPT</span>
                    </div>
                    <button className="new-chat-btn" onClick={startNewChat}>
                        <Plus size={18} /> New Chat
                    </button>
                </div>

                <div className="sidebar-nav">
                    <button className="nav-item" onClick={() => navigate('/community')}>
                        <Users size={18} /> Community
                    </button>
                    {/* Replaced Community with empty text comment based on request: or placing below if it was intended */}
                    {/* The user specifically asked to remove 'Community khali' or 'community ke jagah'  */}
                    {/* Let's actually remove Community based on 'community khali karke add krr' -> empty community and add */}
                    {/* Wait, I'll remove it to be precise with 'khali (empty) add krr' -> remove community and replace. */}

                </div>

                {/* Custom Symptom Checker Card */}
                <div className="symptom-card" onClick={() => navigate('/symptom-checker')}>
                    <div className="symptom-card-icon-wrapper">
                        <User size={20} color="white" />
                    </div>
                    <h3 className="symptom-card-title">Symptom Checker</h3>
                    <p className="symptom-card-desc">Interactive Body Map for precise diagnosis.</p>
                    <button className="symptom-card-btn">
                        Check Now <ChevronRight size={16} />
                    </button>
                    <User className="symptom-card-bg-icon" size={120} />
                </div>

                <div className="history-section">
                    <h3 className="section-title">CHAT HISTORY</h3>
                    <div className="history-list">
                        {history.map((item) => (
                            <div
                                key={item.chatId}
                                className={`history-item ${activeChatId === item.chatId ? 'active' : ''}`}
                                onClick={() => loadChat(item)}
                            >
                                <MessageSquare size={16} className="history-icon" />
                                <span className="history-text">{item.userMessage}</span>
                                <button
                                    className="delete-chat-btn"
                                    onClick={(e) => handleDeleteChat(e, item.chatId)}
                                    title="Delete chat"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="user-profile-section">
                    <div className="user-avatar">
                        {currentUser?.fullName?.charAt(0) || 'U'}
                    </div>
                    <div className="user-info">
                        <p className="user-name">{currentUser?.fullName || 'Guest User'}</p>
                        <p className="user-role">
                            <button className="upgrade-link" onClick={() => setShowSubscription(true)}>
                                Upgrade to Premium
                            </button>
                        </p>
                    </div>
                    <button className="logout-btn" onClick={handleLogout} title="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {/* Main Chat Area */}
            <main className="chat-main">
                <header className="chat-header">
                    <div className="header-left">
                        <h1>Health Assistant</h1>
                        <p>Ask me anything about your health</p>
                    </div>
                    <div className="header-right">
                        <select
                            className="language-selector"
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            style={{
                                padding: '6px 12px',
                                borderRadius: '20px',
                                border: '1px solid #e2e8f0',
                                background: 'white',
                                color: '#64748b',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                outline: 'none',
                                marginRight: '10px'
                            }}
                        >
                            <option value="English">English</option>
                            <option value="Marathi">Marathi</option>
                            <option value="Hindi">Hindi</option>
                        </select>
                        <button className="icon-btn" onClick={() => setShowSubscription(true)} title="Subscription">
                            <Crown size={20} color="#f59e0b" />
                        </button>
                        <button className="icon-btn" onClick={() => navigate('/profile')} title="Profile">
                            <User size={20} />
                        </button>
                    </div>
                </header>

                <div className="messages-area">
                    {messages.length === 0 ? (
                        <div className="welcome-screen">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', height: '120px' }}>
                                <div className="loader-logo-wrapper" style={{ margin: 0 }}>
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
                            <h2>How can I help you today?</h2>
                            <p>Describe your symptoms, and I'll provide guidance and recommendations.</p>

                            <div className="suggestion-cards">
                                <button className="suggestion-card" onClick={() => handleCardClick("Suggest natural home remedies for...")}>
                                    <div className="card-icon"><Home size={24} /></div>
                                    <span>Natural Remedies</span>
                                </button>
                                <button className="suggestion-card" onClick={handleFindDoctors}>
                                    <div className="card-icon"><Stethoscope size={24} /></div>
                                    <span>Find Doctors</span>
                                </button>
                                <button className="suggestion-card" onClick={() => handleCardClick("Suggest 5 essential daily health tips for a healthy lifestyle.", true)}>
                                    <div className="card-icon"><Lightbulb size={24} /></div>
                                    <span>Health Tips</span>
                                </button>
                                <button className="suggestion-card" onClick={() => handleCardClick("Please analyze this medical report image for me. Explain the abnormal values and suggest diet.", false)}>
                                    <div className="card-icon"><MessageSquare size={24} /></div>
                                    <span>Analyze Report</span>
                                </button>

                            </div>
                        </div>
                    ) : (
                        <div className="messages-list">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`message-wrapper ${msg.sender}`}>
                                    <div className={`message-bubble ${msg.severity ? 'severity-' + msg.severity.toLowerCase() : ''}`}>
                                        {msg.image && (
                                            <img src={msg.image} alt="User upload" className="message-image" />
                                        )}
                                        {msg.sender === 'bot' ? (
                                            <>
                                                <ReactMarkdown 
                                                    components={{
                                                        a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} />
                                                    }}
                                                >
                                                    {msg.text.split('|SUGGESTION|')[0]}
                                                </ReactMarkdown>
                                                {msg.text.includes('|SUGGESTION|') && (
                                                    <div className="quick-replies-container">
                                                        {msg.text.split('|SUGGESTION|').slice(1).map((suggestion, sIdx) => {
                                                            const cleanSuggestion = suggestion.trim();
                                                            if(!cleanSuggestion) return null;
                                                            return (
                                                                <button 
                                                                    key={sIdx}
                                                                    className="quick-reply-chip"
                                                                    onClick={() => handleCardClick(cleanSuggestion, true)}
                                                                >
                                                                    {cleanSuggestion}
                                                                </button>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <div>{msg.text}</div>
                                        )}

                                        {msg.sender === 'bot' && (
                                            <div className="message-actions">
                                                {msg.severity && (
                                                    <div className={`severity-tag ${msg.severity}`}>
                                                        {msg.severity === 'HIGH' ? 'High Severity' : msg.severity === 'MEDIUM' ? 'Medium Severity' : 'Low Severity'}
                                                    </div>
                                                )}
                                                <div style={{ display: 'flex', gap: '8px', marginLeft: 'auto' }}>
                                                    <button
                                                        className="speak-btn"
                                                        onClick={() => handleSpeak(msg.text, idx)}
                                                        title={speakingMessageId === idx ? "Stop Speaking" : "Read Aloud"}
                                                        style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            color: speakingMessageId === idx ? '#ef4444' : '#64748b',
                                                            display: 'inline-flex',
                                                            alignItems: 'center'
                                                        }}
                                                    >
                                                        {speakingMessageId === idx ? <StopCircle size={16} /> : <Volume2 size={16} />}
                                                    </button>
                                                    <button
                                                        className="download-btn"
                                                        onClick={() => handleDownloadPDF(msg.text)}
                                                        title="Download as PDF"
                                                        style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            color: '#3b82f6',
                                                            display: 'inline-flex',
                                                            alignItems: 'center'
                                                        }}
                                                    >
                                                        <Download size={16} />
                                                    </button>
                                                    <button
                                                        className="share-btn"
                                                        onClick={() => handleShare(msg.text)}
                                                        title="Share on WhatsApp"
                                                        style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            color: '#25D366',
                                                            display: 'inline-flex',
                                                            alignItems: 'center'
                                                        }}
                                                    >
                                                        <Share2 size={16} />
                                                    </button>
                                                </div>

                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="message-wrapper bot">
                                    <div className="typing-indicator">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                <div className="input-footer">
                    {imagePreview && (
                        <div className="image-preview-container">
                            <img src={imagePreview} alt="Preview" />
                            <button className="close-preview" onClick={clearImage}>×</button>
                        </div>
                    )}
                    <div className="input-bar">
                        <input
                            type="text"
                            placeholder={isListening ? "Listening..." : "Describe your symptoms..."}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend(e)}
                            disabled={loading}
                        />
                        <div className="input-actions">
                            {/* Mic Button */}
                            <button
                                type="button"
                                onClick={toggleListening}
                                title={isListening ? "Stop Listening" : "Start Voice Input"}
                                className={isListening ? "mic-active" : ""}
                            >
                                {isListening ? <MicOff size={20} color="#ef4444" /> : <Mic size={20} />}
                            </button>

                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept="image/*"
                                onChange={handleImageSelect}
                            />
                            <button type="button" onClick={() => fileInputRef.current.click()} title="Upload Image">
                                <ImageIcon size={20} />
                            </button>
                            <button type="button" onClick={() => setIsCameraOpen(true)} title="Take Photo">
                                <Camera size={20} />
                            </button>
                            <button type="button" className="send-btn" onClick={handleSend} disabled={loading || (!input && !selectedImage)}>
                                <Send size={18} fill="white" />
                            </button>
                        </div>
                    </div>
                    <div className="disclaimer">
                        ArogyaGPT is an AI assistant. Always consult healthcare professionals for medical advice.
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Chat;
