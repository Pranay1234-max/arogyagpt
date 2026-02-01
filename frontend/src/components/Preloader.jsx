import React from 'react';
import { Heart, Brain, Activity } from 'lucide-react';
import '../styles/preloader.css';

const Preloader = () => {
    return (
        <div className="preloader-container">
            <div className="loader-logo-wrapper">
                {/* Spinning Arcs handled by CSS on this wrapper or internal divs */}
                <div className="loader-ring"></div>

                {/* Main Icon */}
                <Heart size={48} fill="#10b981" color="#10b981" className="loader-heart" />

                {/* Satellite Icons */}
                <div className="loader-satellite loader-brain">
                    <Brain size={16} color="#3b82f6" />
                </div>
                <div className="loader-satellite loader-pulse">
                    <Activity size={16} color="#10b981" />
                </div>
            </div>

            <h1 className="loader-title">ArogyaGPT</h1>
            <p className="loader-subtitle">
                Initializing your health assistant...
            </p>

            <div className="loader-dots">
                <div className="loader-dot" style={{ background: '#3b82f6' }}></div> {/* Blue */}
                <div className="loader-dot" style={{ background: '#10b981' }}></div> {/* Green */}
                <div className="loader-dot" style={{ background: '#0d9488' }}></div> {/* Teal */}
            </div>
        </div>
    );
};

export default Preloader;
