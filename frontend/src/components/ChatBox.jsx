import React, { useEffect, useRef } from 'react';
import Message from './Message';
import Loader from './Loader';
import '../styles/chat.css';

const ChatBox = ({ messages, loading }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    return (
        <div className="chat-box">
            {messages.length === 0 && (
                <div style={{ textAlign: 'center', marginTop: '2rem', color: '#888' }}>
                    <h3>Welcome to ArogyaGPT</h3>
                    <p>Describe your symptoms to get started.</p>
                </div>
            )}

            {messages.map((msg, index) => (
                <Message
                    key={index}
                    text={msg.text}
                    sender={msg.sender}
                    severity={msg.severity}
                />
            ))}

            {loading && <Loader />}

            <div ref={messagesEndRef} />
        </div>
    );
};

export default ChatBox;
