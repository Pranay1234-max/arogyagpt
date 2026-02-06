import React, { useState } from 'react';
import { X, Image, Send } from 'lucide-react';
import api from '../../api/axios'; // Access axios instance

const CreatePostModal = ({ isOpen, onClose, onPostCreated }) => {
    const [caption, setCaption] = useState('');
    const [category, setCategory] = useState('General');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('caption', caption);
        formData.append('category', category);
        if (image) formData.append('image', image);

        try {
            const token = localStorage.getItem('token');
            const response = await api.post('/community/posts', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            });
            onPostCreated(response.data);
            onClose();
            // Reset form
            setCaption('');
            setImage(null);
            setPreview(null);
        } catch (error) {
            console.error("Failed to create post", error);
            alert("Failed to share remedy. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', zIndex: 1000,
            display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
            <div className="modal-content" style={{
                background: 'white', borderRadius: '20px', width: '90%', maxWidth: '500px',
                padding: '2rem', position: 'relative'
            }}>
                <button onClick={onClose} style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    background: 'none', border: 'none', cursor: 'pointer'
                }}><X size={24} /></button>

                <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#1e293b' }}>Share Your Remedy</h2>

                <form onSubmit={handleSubmit}>
                    <textarea
                        placeholder="Describe your remedy..."
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        style={{
                            width: '100%', height: '100px', padding: '1rem',
                            borderRadius: '12px', border: '1px solid #e2e8f0',
                            fontFamily: 'inherit', resize: 'none', marginBottom: '1rem'
                        }}
                        required
                    />

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem', borderRadius: '12px',
                                border: '1px solid #e2e8f0', background: 'white'
                            }}
                        >
                            <option>General</option>
                            <option>Skin Care</option>
                            <option>Cold & Flu</option>
                            <option>Digestion</option>
                            <option>Hair Care</option>
                            <option>Pain Relief</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label className="image-upload-label" style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            cursor: 'pointer', color: '#3b82f6', fontWeight: '500'
                        }}>
                            <Image size={20} />
                            {image ? 'Change Photo' : 'Add Photo'}
                            <input type="file" accept="image/*" onChange={handleImageChange} hidden />
                        </label>

                        {preview && (
                            <div style={{ marginTop: '1rem', borderRadius: '12px', overflow: 'hidden', height: '150px' }}>
                                <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        )}
                    </div>

                    <button type="submit" disabled={loading} style={{
                        width: '100%', padding: '1rem', borderRadius: '12px',
                        background: '#10b981', color: 'white', border: 'none',
                        fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem'
                    }}>
                        {loading ? 'Posting...' : <><Send size={18} /> Share Post</>}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePostModal;
