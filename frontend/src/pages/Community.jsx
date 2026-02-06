import React, { useState, useEffect } from 'react';
// Navbar handled in App.jsx
import PostCard from '../components/community/PostCard';
import CreatePostModal from '../components/community/CreatePostModal';
import { PlusCircle, Search } from 'lucide-react';
import api from '../api/axios';
import AuthService from '../services/authService';

const Community = () => {
    const [posts, setPosts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await api.get('/community/posts');
            setPosts(response.data);
        } catch (error) {
            console.error("Failed to fetch posts", error);
        }
    };

    const handlePostCreated = (newPost) => {
        setPosts([newPost, ...posts]);
    };

    const filteredPosts = posts.filter(post =>
        post.caption?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'Outfit', sans-serif" }}>
            {/* Navbar removed as it is already in App.jsx */}

            <main style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '6rem', paddingBottom: '4rem', paddingLeft: '1rem', paddingRight: '1rem' }}>

                {/* Community Header */}
                <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2rem', color: '#1e293b', marginBottom: '0.5rem' }}>Community Remedies</h1>
                    <p style={{ color: '#64748b' }}>Discover and share natural home remedies.</p>
                </div>

                {/* Actions Bar */}
                <div style={{
                    display: 'flex', gap: '1rem', marginBottom: '2rem',
                    background: 'white', padding: '1rem', borderRadius: '16px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                        <input
                            type="text"
                            placeholder="Search remedies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem 1rem 0.8rem 3rem',
                                border: '1px solid #e2e8f0', borderRadius: '12px',
                                background: '#f8fafc'
                            }}
                        />
                    </div>
                    {AuthService.isAuthenticated() && (
                        <button
                            onClick={() => setIsModalOpen(true)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.5rem',
                                padding: '0.8rem 1.5rem', background: '#10b981',
                                color: 'white', border: 'none', borderRadius: '12px',
                                fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap'
                            }}
                        >
                            <PlusCircle size={20} /> Create
                        </button>
                    )}
                </div>

                {/* Feed */}
                <div className="feed-container">
                    {filteredPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}

                    {filteredPosts.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                            <p>No remedies found. Be the first to share one!</p>
                        </div>
                    )}
                </div>
            </main>

            <CreatePostModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onPostCreated={handlePostCreated}
            />
        </div>
    );
};

export default Community;
