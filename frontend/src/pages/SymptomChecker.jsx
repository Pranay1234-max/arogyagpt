import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BodyMap from '../components/BodyMap';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';
import '../styles/auth_premium.css';

const SymptomChecker = () => {
    const navigate = useNavigate();
    const [selectedPart, setSelectedPart] = useState(null);
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [viewMode, setViewMode] = useState('2d'); // '2d' or '3d'

    const handlePartSelect = (part) => {
        setSelectedPart(part);
        // Reset symptoms when swtiching parts? Or keep them? Let's keep distinct lists per part logic later if needed.
        // For now, simplify: Focusing on one part at a time for the flow
    };

    const toggleSymptom = (symptom) => {
        if (selectedSymptoms.includes(symptom)) {
            setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
        } else {
            setSelectedSymptoms([...selectedSymptoms, symptom]);
        }
    };

    const handleStartDiagnosis = () => {
        if (!selectedPart || selectedSymptoms.length === 0) return;

        const message = `I am experiencing ${selectedSymptoms.join(', ')} in my ${selectedPart.name}. Please suggest extensive diagnosis and remedies.`;
        navigate('/chat', { state: { initialMessage: message, autoSend: true } });
    };

    return (
        <div className="mobile-padded" style={{ minHeight: '100vh', background: '#f8fafc', padding: '2rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="mobile-padded"
                    style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        background: 'none', border: 'none', color: '#64748b',
                        cursor: 'pointer', marginBottom: '2rem', fontWeight: '600'
                    }}
                >
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>

                <div className="symptom-checker-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

                    {/* Left: Body Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{ background: 'white', padding: '3rem', borderRadius: '30px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', textAlign: 'center' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#1e293b', margin: 0 }}>Where does it hurt?</h2>
                        </div>
                        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Click on the body part to view common symptoms.</p>
                        
                        <BodyMap onPartSelect={handlePartSelect} />
                    </motion.div>

                    {/* Right: Symptom Selection */}
                    <div style={{ position: 'relative', minHeight: '500px' }}>
                        <AnimatePresence mode='wait'>
                            {selectedPart ? (
                                <motion.div
                                    key="selection"
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 50 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    <h3 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#10b981', marginBottom: '1.5rem' }}>
                                        {selectedPart.name} Symptoms
                                    </h3>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                                        {selectedPart.symptoms.map(symptom => (
                                            <div
                                                key={symptom}
                                                onClick={() => toggleSymptom(symptom)}
                                                style={{
                                                    padding: '1rem',
                                                    borderRadius: '12px',
                                                    border: selectedSymptoms.includes(symptom) ? '2px solid #10b981' : '1px solid #e2e8f0',
                                                    background: selectedSymptoms.includes(symptom) ? '#ecfdf5' : 'white',
                                                    color: selectedSymptoms.includes(symptom) ? '#065f46' : '#475569',
                                                    cursor: 'pointer',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.5rem',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                {selectedSymptoms.includes(symptom) && <Check size={16} />}
                                                {symptom}
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ background: '#eff6ff', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                        <AlertCircle size={24} color="#3b82f6" style={{ flexShrink: 0 }} />
                                        <p style={{ fontSize: '0.9rem', color: '#1e40af', margin: 0 }}>
                                            Select all that apply. Our AI allows for multiple symptom analysis for better accuracy.
                                        </p>
                                    </div>

                                    <button
                                        onClick={handleStartDiagnosis}
                                        disabled={selectedSymptoms.length === 0}
                                        style={{
                                            width: '100%',
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            background: selectedSymptoms.length > 0 ? '#10b981' : '#cbd5e1',
                                            color: 'white',
                                            fontWeight: '700',
                                            fontSize: '1.1rem',
                                            border: 'none',
                                            cursor: selectedSymptoms.length > 0 ? 'pointer' : 'not-allowed',
                                            boxShadow: selectedSymptoms.length > 0 ? '0 4px 15px rgba(16, 185, 129, 0.4)' : 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        Analyze Symptoms &rarr;
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    style={{
                                        height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        border: '2px dashed #cbd5e1', borderRadius: '30px', color: '#94a3b8'
                                    }}
                                >
                                    <p style={{ fontSize: '1.2rem', fontWeight: '500' }}>Select a body part to begin</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SymptomChecker;
