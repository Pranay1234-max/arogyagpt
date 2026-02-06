import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, ClipboardList } from 'lucide-react';

const ProcessCards = () => {
    const steps = [
        {
            id: 1,
            title: "Describe Symptoms",
            description: "Tell the AI how you are feeling in plain language.",
            icon: <ClipboardList size={32} color="#10b981" />,
            delay: 0
        },
        {
            id: 2,
            title: "Get Analysis",
            description: "AI identifies potential causes and severity levels.",
            icon: <Brain size={32} color="#3b82f6" />,
            delay: 0.2
        },
        {
            id: 3,
            title: "Receive Remedy",
            description: "Get step-by-step natural home remedies instantly.",
            icon: <Activity size={32} color="#8b5cf6" />,
            delay: 0.4
        }
    ];

    return (
        <section className="process-section">
            <div className="container">
                <div className="section-header center">
                    <span className="section-tag">How It Works</span>
                    <h2 className="section-title">Simple Steps to Better Health</h2>
                </div>

                <div className="process-grid">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            className="process-card"
                            data-aos="fade-up"
                            data-aos-delay={index * 200}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 20px 30px rgba(0,0,0,0.1)",
                                background: "white"
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="step-number-badge">{step.id}</div>
                            <div className="process-icon-container">
                                {step.icon}
                            </div>
                            <h3 className="process-title">{step.title}</h3>
                            <p className="process-desc">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessCards;
