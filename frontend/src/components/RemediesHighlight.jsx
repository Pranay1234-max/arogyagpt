import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, ArrowRight, Heart, Droplets, Coffee, Wind } from 'lucide-react';

const RemediesHighlight = () => {
    const scrollContainerRef = useRef(null);

    const remedies = [
        {
            id: 1,
            title: "Hydration & rest for fever",
            description: "Drink plenty of fluids and get adequate rest. Water, herbal teas, and electrolyte solutions help maintain hydration.",
            icon: <Droplets size={24} color="white" />,
            color: "#3b82f6"
        },
        {
            id: 2,
            title: "Herbal tea for sore throat",
            description: "Warm herbal teas with honey and ginger can soothe irritation. Gargle with warm salt water 2-3 times daily.",
            icon: <Coffee size={24} color="white" />,
            color: "#10b981"
        },
        {
            id: 3,
            title: "Steam inhalation for congestion",
            description: "Inhale steam from hot water with eucalyptus oil. Cover your head with a towel and breathe deeply for 5-10 minutes.",
            icon: <Wind size={24} color="white" />,
            color: "#14b8a6"
        },
        // Duplicate for scrolling demo
        {
            id: 4,
            title: "Ginger tea for nausea",
            description: "Fresh ginger tea can help settle an upset stomach and reduce feelings of nausea effectively.",
            icon: <Coffee size={24} color="white" />,
            color: "#f59e0b"
        }
    ];

    return (
        <section className="remedies-section">
            <div className="container">
                <div className="remedies-content">
                    {/* Left Text Content */}
                    <div className="remedies-text">
                        <div
                            data-aos="fade-right"
                        >
                            <div className="badge-pill" style={{ background: '#ecfdf5', color: '#059669' }}>
                                <Leaf size={16} /> Remedies
                            </div>
                            <h2 className="remedies-title">
                                Gentle care you can <br />
                                <span className="text-highlight">try today</span>
                            </h2>
                            <p className="remedies-description">
                                Evidence-based home remedies with clear steps, precautions, and when to stop.
                            </p>
                            <Link to="/remedies" className="feature-link">
                                Browse common remedies <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>

                    {/* Right Cards List */}
                    <div
                        className="remedies-list-container"
                        data-aos="fade-left"
                    >
                        <div className="remedies-scroll-area" ref={scrollContainerRef}>
                            {remedies.map((remedy) => (
                                <motion.div
                                    key={remedy.id}
                                    className="remedy-card"
                                    whileHover={{ y: -8 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <div className="remedy-img-placeholder" style={{ backgroundColor: remedy.color }}>
                                        {remedy.icon}
                                    </div>
                                    <div className="remedy-info">
                                        <h4>{remedy.title}</h4>
                                        <p>{remedy.description}</p>
                                    </div>
                                    <button className="remedy-like-btn">
                                        <Heart size={18} />
                                    </button>
                                </motion.div>
                            ))}
                            <div className="view-all-link">
                                <Link to="/remedies">View all remedies <ArrowRight size={14} /></Link>
                            </div>
                        </div>
                        {/* Custom Scrollbar Visual (CSS handled) */}
                        <div className="custom-scrollbar-track">
                            <div className="custom-scrollbar-thumb"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RemediesHighlight;
