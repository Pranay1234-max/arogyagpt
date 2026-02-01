import React from 'react';
import '../styles/chat.css';

const Loader = () => {
    return (
        <div className="message-wrapper bot">
            <div className="message-bubble">
                <div className="loading-dots">
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                </div>
            </div>
        </div>
    );
};

export default Loader;
