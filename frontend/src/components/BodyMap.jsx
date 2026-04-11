import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BodyMap = ({ onPartSelect }) => {
    const [hoveredPart, setHoveredPart] = useState(null);

    const parts = [
        {
            id: 'head',
            name: 'Head & Neck',
            d: "M140 30 Q140 10 160 10 T180 30 Q180 50 160 55 Q140 50 140 30 Z M160 55 L160 70", // Simplified Head & Neck
            symptoms: ['Headache', 'Dizziness', 'Vision Issues', 'Neck Pain', 'Sore Throat']
        },
        {
            id: 'chest',
            name: 'Chest',
            d: "M130 70 L190 70 L180 130 L140 130 Z", // Simplified Chest
            symptoms: ['Chest Pain', 'Shortness of Breath', 'Heart Palpitations', 'Cough']
        },
        {
            id: 'stomach',
            name: 'Stomach',
            d: "M140 130 L180 130 L180 180 L140 180 Z", // Simplified stomach
            symptoms: ['Stomach Pain', 'Nausea', 'Bloating', 'Indigestion', 'Diarrhea']
        },
        {
            id: 'left_arm',
            name: 'Left Arm',
            d: "M130 70 L110 150 L125 150 L140 80", // Left Arm (from patient perspective, right side of screen)
            symptoms: ['Left Shoulder Pain', 'Left Elbow Pain', 'Left Wrist Pain', 'Numbness in Left Arm']
        },
        {
            id: 'right_arm',
            name: 'Right Arm',
            d: "M190 70 L210 150 L195 150 L180 80", // Right Arm (from patient perspective, left side of screen)
            symptoms: ['Right Shoulder Pain', 'Right Elbow Pain', 'Right Wrist Pain', 'Numbness in Right Arm']
        },
        {
            id: 'left_leg',
            name: 'Left Leg',
            d: "M180 180 L180 300 L165 300 L165 190", // Left Leg (from patient perspective, right side of screen)
            symptoms: ['Left Knee Pain', 'Left Hip Pain', 'Left Ankle Pain', 'Swelling in Left Leg', 'Cramps in Left Leg']
        },
        {
            id: 'right_leg',
            name: 'Right Leg',
            d: "M140 180 L140 300 L155 300 L155 190", // Right Leg (from patient perspective, left side of screen)
            symptoms: ['Right Knee Pain', 'Right Hip Pain', 'Right Ankle Pain', 'Swelling in Right Leg', 'Cramps in Right Leg']
        }
    ];

    return (
        <div style={{ position: 'relative', width: '320px', height: '400px', margin: '0 auto' }}>
            <svg viewBox="0 0 320 400" style={{ width: '100%', height: '100%', filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.1))' }}>
                {parts.map((part) => (
                    <motion.path
                        key={part.id}
                        d={part.d}
                        fill={hoveredPart === part.id ? '#10b981' : '#e2e8f0'}
                        stroke="white"
                        strokeWidth="2"
                        onMouseEnter={() => setHoveredPart(part.id)}
                        onMouseLeave={() => setHoveredPart(null)}
                        onClick={() => onPartSelect(part)}
                        style={{ cursor: 'pointer' }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{
                            opacity: 1,
                            scale: hoveredPart === part.id ? 1.05 : 1,
                            fill: hoveredPart === part.id ? '#10b981' : '#cbd5e1'
                        }}
                        transition={{ duration: 0.3 }}
                    />
                ))}
                {/* Labels */}
                {parts.map((part) => (
                    hoveredPart === part.id && (
                        <motion.text
                            key={`label-${part.id}`}
                            x="160"
                            y="380"
                            textAnchor="middle"
                            fill="#1e293b"
                            fontSize="18"
                            fontWeight="bold"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {part.name}
                        </motion.text>
                    )
                ))}
            </svg>
        </div>
    );
};

export default BodyMap;
