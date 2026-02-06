import React from 'react';
import { MessageSquare, Send, User, Bot, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FeatureHighlight = () => {
    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const fadeInLeft = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className="feature-highlight-section">
            <div className="container">
                <div className="feature-content">

                    <div
                        data-aos="fade-right"
                        className="feature-text-content"
                    >
                        <div className="badge-pill">
                            <MessageSquare size={16} /> Chat
                        </div>
                        <h2 className="feature-title">
                            Talk it through—<br />
                            <span className="text-highlight">naturally</span>
                        </h2>
                        <p className="feature-description">
                            Explain symptoms in your own words. ArogyaGPT asks follow-ups to narrow down possibilities.
                        </p>
                        <div>
                            <Link to="/chat" className="feature-link">
                                See example conversations <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>

                    <div
                        data-aos="fade-left"
                        data-aos-delay="200"
                        className="feature-visual"
                    >
                        <motion.div
                            className="chat-interface-mockup"
                            animate={{ y: [0, -15, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut"
                            }}
                        >
                            <div className="chat-header">
                                <div className="bot-avatar-sm">
                                    <Bot size={20} color="white" />
                                </div>
                                <div className="chat-info">
                                    <span className="bot-name">ArogyaGPT</span>
                                    <span className="status-dot-container"><span className="status-dot"></span> Online</span>
                                </div>
                            </div>

                            <div className="chat-body-mock">
                                {/* Bot Message */}
                                <div className="mock-message bot-msg">
                                    <div className="msg-avatar">
                                        <Bot size={16} color="white" />
                                    </div>
                                    <motion.div
                                        className="msg-bubble"
                                        whileHover={{ y: -4 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        Hello! I'm ArogyaGPT. How are you feeling today?
                                    </motion.div>
                                </div>

                                {/* User Message */}
                                <div className="mock-message user-msg">
                                    <motion.div
                                        className="msg-bubble user-bubble"
                                        whileHover={{ y: -4 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        I've had a headache and mild fever since yesterday.
                                    </motion.div>
                                    <div className="msg-avatar user-avatar-bg">
                                        <User size={16} color="white" />
                                    </div>
                                </div>

                                {/* Bot Message */}
                                <div className="mock-message bot-msg">
                                    <div className="msg-avatar">
                                        <Bot size={16} color="white" />
                                    </div>
                                    <motion.div
                                        className="msg-bubble"
                                        whileHover={{ y: -4 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        I understand. Let me ask a few questions to help you better. Is the headache on one side or both sides?
                                    </motion.div>
                                </div>

                                {/* User Message */}
                                <div className="mock-message user-msg">
                                    <motion.div
                                        className="msg-bubble user-bubble"
                                        whileHover={{ y: -4 }}
                                        transition={{ type: "spring", stiffness: 400 }}
                                    >
                                        It's mostly on my forehead and temples.
                                    </motion.div>
                                    <div className="msg-avatar user-avatar-bg">
                                        <User size={16} color="white" />
                                    </div>
                                </div>
                            </div>

                            <div className="chat-input-mock">
                                <span className="placeholder-text">Type your symptoms...</span>
                                <div className="send-btn-mock">
                                    <Send size={16} color="white" />
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div >
        </section >
    );
};

export default FeatureHighlight;
