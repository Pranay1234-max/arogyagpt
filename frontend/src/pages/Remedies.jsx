import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ArrowRight, X, Clock, AlertCircle, CheckCircle, Plus, Trash2 } from 'lucide-react';

const Remedies = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRemedy, setSelectedRemedy] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const defaultRemedies = [
        {
            id: 1,
            title: "Hydration & rest for fever",
            description: "Drink plenty of fluids and get adequate rest. Water, herbal teas, and electrolyte solutions help maintain hydration.",
            category: "Fever",
            color: "#3b82f6",
            instructions: [
                "Drink at least 8-10 glasses of water daily.",
                "Include electrolyte-rich drinks like coconut water.",
                "Rest in a cool, well-ventilated room.",
                "Apply a cool damp cloth to your forehead."
            ],
            precautions: "Seek medical attention if fever exceeds 103°F (39.4°C) or lasts more than 3 days."
        },
        {
            id: 2,
            title: "Herbal tea for sore throat",
            description: "Warm herbal teas with honey and ginger can soothe irritation. Gargle with warm salt water 2-3 times daily.",
            category: "Cold & Flu",
            color: "#10b981",
            instructions: [
                "Boil water with crushed fresh ginger.",
                "Steep for 5-10 minutes.",
                "Add a tablespoon of honey and lemon juice.",
                "Sip slowly while warm."
            ],
            precautions: "Avoid very hot liquids which can scald the throat. Honey is not safe for infants under 1 year."
        },
        {
            id: 3,
            title: "Steam inhalation for congestion",
            description: "Inhale steam from hot water with eucalyptus oil. Cover your head with a towel and breathe deeply for 5-10 minutes.",
            category: "Cold & Flu",
            color: "#14b8a6",
            instructions: [
                "Heat a pot of water until it steams.",
                "Add 2-3 drops of eucalyptus or peppermint oil.",
                "Cover your head with a towel to trap steam.",
                "Breathe deeply through your nose for 5-10 mins."
            ],
            precautions: "Be careful with hot water to avoid burns. Keep eyes closed to prevent irritation from vapors."
        },
        {
            id: 4,
            title: "Ginger tea for nausea",
            description: "Fresh ginger tea can help settle an upset stomach and reduce feelings of nausea effectively.",
            category: "Digestion",
            color: "#f59e0b",
            instructions: [
                "Slice fresh ginger root thinly.",
                "Boil in water for 10 minutes.",
                "Strain and drink small sips.",
                "Can be taken with or without honey."
            ],
            precautions: "Consult a doctor if nausea persists for more than 24 hours or is accompanied by severe pain."
        },
        {
            id: 5,
            title: "Honey and Lemon for Cough",
            description: "Mix honey and fresh lemon juice in warm water. Honey soothes the throat while lemon provides Vitamin C.",
            category: "Cold & Flu",
            color: "#eab308",
            instructions: [
                "Mix 2 teaspoons of honey with warm water.",
                "Add fresh lemon juice.",
                "Drink twice a day for relief.",
                "Can also take a spoonful of raw honey before bed."
            ],
            precautions: "Do not give honey to children under 1 year due to botulism risk."
        },
        {
            id: 6,
            title: "Turmeric Milk for Immunity",
            description: "Golden milk with turmeric and black pepper is a potent anti-inflammatory and immunity booster.",
            category: "General Health",
            color: "#f97316",
            instructions: [
                "Warm a cup of milk (dairy or plant-based).",
                "Stir in 1/2 teaspoon turmeric powder.",
                "Add a pinch of black pepper (enhances absorption).",
                "Sweeten with honey if desired."
            ],
            precautions: "Avoid excessive turmeric consumption if you are on blood-thinning medication."
        }
    ];

    // Initial data moved to state to allow additions
    const [remedies, setRemedies] = useState(() => {
        const saved = localStorage.getItem('arogya_user_remedies');
        const userRemedies = saved ? JSON.parse(saved) : [];
        return [...userRemedies, ...defaultRemedies];
    });

    const [newRemedy, setNewRemedy] = useState({
        title: '',
        category: '',
        description: '',
        instructions: '',
        precautions: ''
    });

    const handleAddRemedy = (e) => {
        e.preventDefault();
        const colors = ["#3b82f6", "#10b981", "#14b8a6", "#f59e0b", "#eab308", "#f97316", "#8b5cf6", "#ec4899"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const remedyToAdd = {
            id: Date.now(), // Unique ID
            ...newRemedy,
            color: randomColor,
            instructions: newRemedy.instructions.split('\n').filter(i => i.trim() !== ''),
            isUserAdded: true // Mark as user added
        };

        const updatedRemedies = [remedyToAdd, ...remedies];
        setRemedies(updatedRemedies);

        // Save user added remedies to localStorage
        const userRemedies = updatedRemedies.filter(r => r.isUserAdded);
        localStorage.setItem('arogya_user_remedies', JSON.stringify(userRemedies));

        setIsAddModalOpen(false);
        setNewRemedy({ title: '', category: '', description: '', instructions: '', precautions: '' });
    };

    const handleDeleteRemedy = (id, e) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this remedy?")) {
            const updatedRemedies = remedies.filter(r => r.id !== id);
            setRemedies(updatedRemedies);

            // Update localStorage
            const userRemedies = updatedRemedies.filter(r => r.isUserAdded);
            localStorage.setItem('arogya_user_remedies', JSON.stringify(userRemedies));
        }
    };

    const filteredRemedies = remedies.filter(remedy =>
        remedy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        remedy.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ paddingTop: '80px', minHeight: '100vh', background: '#f8fafc', position: 'relative' }}>
            <div className="container" style={{ padding: '2rem 8%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '1rem' }}>Natural Home Remedies</h1>
                    <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Explore our collection of safe, evidence-based natural remedies for common ailments.
                    </p>

                    <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>
                        <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={20} />
                        <input
                            type="text"
                            placeholder="Search remedies..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1rem 1rem 1rem 3rem',
                                borderRadius: '50px',
                                border: '1px solid #e2e8f0',
                                outline: 'none',
                                fontSize: '1rem',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
                            }}
                        />
                    </div>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {filteredRemedies.map((remedy, index) => (
                        <motion.div
                            key={remedy.id}
                            layoutId={`card-${remedy.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '24px',
                                border: '1px solid #e2e8f0',
                                display: 'flex',
                                flexDirection: 'column',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
                            onClick={() => setSelectedRemedy(remedy)}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '1rem'
                            }}>
                                <motion.div
                                    layoutId={`icon-${remedy.id}`}
                                    style={{
                                        width: '56px',
                                        height: '56px',
                                        borderRadius: '16px',
                                        background: remedy.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontSize: '1.4rem',
                                        boxShadow: `0 8px 16px ${remedy.color}40`
                                    }}
                                >
                                    {remedy.title.charAt(0)}
                                </motion.div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        background: '#f1f5f9',
                                        color: '#64748b',
                                        padding: '0.35rem 0.85rem',
                                        borderRadius: '50px',
                                        fontWeight: 600,
                                        letterSpacing: '0.3px',
                                        textTransform: 'uppercase'
                                    }}>
                                        {remedy.category}
                                    </span>
                                    {/* Delete Button for User Added Remedies */}
                                    {remedy.isUserAdded && (
                                        <motion.button
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            whileHover={{ scale: 1.1, color: '#ef4444', background: '#fee2e2' }}
                                            onClick={(e) => handleDeleteRemedy(remedy.id, e)}
                                            style={{
                                                background: 'rgba(255,255,255,0.8)',
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '50%',
                                                width: '32px',
                                                height: '32px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                color: '#94a3b8',
                                            }}
                                            title="Delete Remedy"
                                        >
                                            <Trash2 size={16} />
                                        </motion.button>
                                    )}
                                </div>
                            </div>

                            <motion.h3 layoutId={`title-${remedy.id}`} style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.75rem', lineHeight: 1.3 }}>{remedy.title}</motion.h3>
                            <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>{remedy.description}</p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                                <span style={{ color: '#10b981', fontWeight: 600, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    Read more <ArrowRight size={16} />
                                </span>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        // Specific heart logic
                                    }}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                                >
                                    <Heart size={20} color="#cbd5e1" />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Floating Action Button for Adding Remedy */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsAddModalOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: '#10b981',
                    color: 'white',
                    border: 'none',
                    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 45
                }}
            >
                <Plus size={32} />
            </motion.button>

            {/* Add Remedy Modal */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAddModalOpen(false)}
                            style={{
                                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                                background: 'rgba(0,0,0,0.5)', zIndex: 50, backdropFilter: 'blur(5px)'
                            }}
                        />
                        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, pointerEvents: 'none' }}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                style={{
                                    background: 'white', width: '90%', maxWidth: '500px', borderRadius: '24px',
                                    padding: '2rem', pointerEvents: 'auto', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b' }}>Add New Remedy</h2>
                                    <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                        <X size={24} color="#64748b" />
                                    </button>
                                </div>

                                <form onSubmit={handleAddRemedy} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <input
                                        type="text"
                                        placeholder="Remedy Title"
                                        required
                                        value={newRemedy.title}
                                        onChange={(e) => setNewRemedy({ ...newRemedy, title: e.target.value })}
                                        style={{ padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem' }}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Category (e.g. Cough, Immunity)"
                                        required
                                        value={newRemedy.category}
                                        onChange={(e) => setNewRemedy({ ...newRemedy, category: e.target.value })}
                                        style={{ padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem' }}
                                    />
                                    <textarea
                                        placeholder="Short Description"
                                        required
                                        value={newRemedy.description}
                                        onChange={(e) => setNewRemedy({ ...newRemedy, description: e.target.value })}
                                        style={{ padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', minHeight: '80px' }}
                                    />
                                    <textarea
                                        placeholder="Instructions (one per line)"
                                        required
                                        value={newRemedy.instructions}
                                        onChange={(e) => setNewRemedy({ ...newRemedy, instructions: e.target.value })}
                                        style={{ padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', minHeight: '100px' }}
                                    />
                                    <textarea
                                        placeholder="Precautions"
                                        required
                                        value={newRemedy.precautions}
                                        onChange={(e) => setNewRemedy({ ...newRemedy, precautions: e.target.value })}
                                        style={{ padding: '0.8rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '1rem', minHeight: '60px' }}
                                    />
                                    <button type="submit" style={{
                                        background: '#10b981', color: 'white', padding: '1rem', borderRadius: '12px',
                                        fontSize: '1rem', fontWeight: 600, border: 'none', cursor: 'pointer', marginTop: '0.5rem'
                                    }}>
                                        Add Remedy
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            {/* Detailed View Modal */}
            <AnimatePresence>
                {selectedRemedy && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedRemedy(null)}
                            style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0,0,0,0.3)',
                                backdropFilter: 'blur(4px)',
                                zIndex: 40
                            }}
                        />
                        <div style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 50,
                            pointerEvents: 'none'
                        }}>
                            <motion.div
                                layoutId={`card-${selectedRemedy.id}`}
                                style={{
                                    background: 'white',
                                    width: '90%',
                                    maxWidth: '600px',
                                    maxHeight: '85vh',
                                    borderRadius: '32px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                    pointerEvents: 'auto'
                                }}
                            >
                                <button
                                    onClick={() => setSelectedRemedy(null)}
                                    style={{
                                        position: 'absolute',
                                        top: '1.5rem',
                                        right: '1.5rem',
                                        background: 'rgba(255,255,255,0.8)',
                                        border: 'none',
                                        borderRadius: '50%',
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        zIndex: 10,
                                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    <X size={20} color="#1e293b" />
                                </button>

                                <div style={{ padding: '2.5rem', overflowY: 'auto' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                                        <motion.div
                                            layoutId={`icon-${selectedRemedy.id}`}
                                            style={{
                                                width: '72px',
                                                height: '72px',
                                                borderRadius: '20px',
                                                background: selectedRemedy.color,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontWeight: 'bold',
                                                fontSize: '2rem',
                                                boxShadow: `0 10px 25px ${selectedRemedy.color}50`
                                            }}
                                        >
                                            {selectedRemedy.title.charAt(0)}
                                        </motion.div>
                                        <div>
                                            <span style={{
                                                fontSize: '0.9rem',
                                                color: selectedRemedy.color,
                                                fontWeight: 700,
                                                letterSpacing: '0.5px',
                                                textTransform: 'uppercase',
                                                display: 'block',
                                                marginBottom: '0.25rem'
                                            }}>
                                                {selectedRemedy.category}
                                            </span>
                                            <motion.h2 layoutId={`title-${selectedRemedy.id}`} style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.1 }}>
                                                {selectedRemedy.title}
                                            </motion.h2>
                                        </div>
                                    </div>

                                    <div style={{ marginBottom: '2rem' }}>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Clock size={18} color="#64748b" /> How to use
                                        </h4>
                                        <ul style={{ paddingLeft: '0', listStyle: 'none' }}>
                                            {selectedRemedy.instructions && selectedRemedy.instructions.map((step, i) => (
                                                <li key={i} style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', fontSize: '1rem', color: '#475569', lineHeight: '1.6' }}>
                                                    <span style={{
                                                        width: '24px',
                                                        height: '24px',
                                                        background: '#f1f5f9',
                                                        borderRadius: '50%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '0.8rem',
                                                        fontWeight: 700,
                                                        color: '#64748b',
                                                        flexShrink: 0
                                                    }}>{i + 1}</span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div style={{ background: '#fef2f2', padding: '1.5rem', borderRadius: '16px', border: '1px solid #fee2e2' }}>
                                        <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#ef4444', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <AlertCircle size={18} /> Precautions
                                        </h4>
                                        <p style={{ fontSize: '0.95rem', color: '#b91c1c', margin: 0, lineHeight: '1.6' }}>
                                            {selectedRemedy.precautions}
                                        </p>
                                    </div>

                                    <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
                                        <button
                                            onClick={() => {
                                                // Handle add to favorites or similar
                                                setSelectedRemedy(null);
                                            }}
                                            style={{
                                                background: '#10b981',
                                                color: 'white',
                                                border: 'none',
                                                padding: '1rem 3rem',
                                                borderRadius: '50px',
                                                fontSize: '1.1rem',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                boxShadow: '0 10px 20px rgba(16, 185, 129, 0.3)',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem'
                                            }}
                                        >
                                            <CheckCircle size={20} /> Got it
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Remedies;
