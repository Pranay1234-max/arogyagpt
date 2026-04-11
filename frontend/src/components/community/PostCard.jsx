import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Download, Bookmark, Send } from 'lucide-react';
import AuthService from '../../services/authService';
import html2pdf from 'html2pdf.js';
import api from '../../api/axios';

const PostCard = ({ post }) => {
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(post.likesCount || 0);

    const navigate = useNavigate();

    const handleLike = async () => {
        if (!AuthService.isAuthenticated()) {
            navigate('/login');
            return;
        }

        // Optimistic update
        setLiked(!liked);
        setLikesCount(prev => liked ? prev - 1 : prev + 1);

        try {
            await api.post(`/community/posts/${post.id}/like`);
        } catch (error) {
            console.error("Failed to like post", error);
            // Revert changes if failed
            setLiked(liked);
            setLikesCount(post.likesCount || 0);
        }
    };

    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState('');

    const toggleComments = async () => {
        if (!showComments) {
            try {
                const response = await api.get(`/community/posts/${post.id}/comments`);
                setComments(response.data);
            } catch (error) {
                console.error("Failed to fetch comments", error);
            }
        }
        setShowComments(!showComments);
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!AuthService.isAuthenticated()) {
            navigate('/login');
            return;
        }
        if (!newComment.trim()) return;

        try {
            const response = await api.post(`/community/posts/${post.id}/comments`, newComment, {
                headers: { 'Content-Type': 'text/plain' }
            });
            setComments([response.data, ...comments]);
            setNewComment('');
        } catch (error) {
            console.error("Failed to add comment", error);
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: `Post by ${post.user?.fullName || 'User'}`,
            text: post.caption,
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            try {
                await navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
            } catch (err) {
                console.error('Failed to copy link:', err);
            }
        }
    };

    const handleDownload = () => {
        const element = document.getElementById(`post-${post.id}`);
        const opt = {
            margin: 0.5,
            filename: `post-${post.id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    return (
        <div id={`post-${post.id}`} className="post-card fade-in" style={{
            background: 'white',
            borderRadius: '16px',
            marginBottom: '2rem',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid #f1f5f9'
        }}>
            {/* Header */}
            <div className="post-header" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="user-avatar" style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: '#10b981',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                }}>
                    {post.user?.fullName?.charAt(0) || 'U'}
                </div>
                <div>
                    <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{post.user?.fullName || 'Anonymous'}</h4>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>

            {/* Image */}
            {post.imageUrl && (
                <div className="post-image-container" style={{ width: '100%', height: '400px', overflow: 'hidden', background: '#f8fafc' }}>
                    <img
                        src={post.imageUrl.startsWith('http') ? post.imageUrl : `http://localhost:8080${post.imageUrl.startsWith('/') ? '' : '/'}${post.imageUrl}`}
                        alt="Remedy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                            console.error("Image load failed:", e.target.src);
                            e.target.src = "https://placehold.co/600x400?text=Remedy+Image";
                        }}
                    />
                </div>
            )}

            {/* Actions */}
            <div className="post-actions" style={{ padding: '0.8rem 1rem', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Heart
                        size={24}
                        className="action-icon"
                        color={liked ? "#ef4444" : "currentColor"}
                        fill={liked ? "#ef4444" : "none"}
                        onClick={handleLike}
                        style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                    />
                    <MessageCircle
                        size={24}
                        className="action-icon"
                        style={{ cursor: 'pointer' }}
                        onClick={toggleComments}
                    />
                    <Share2
                        size={24}
                        className="action-icon"
                        style={{ cursor: 'pointer' }}
                        onClick={handleShare}
                    />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Download size={24} className="action-icon" onClick={handleDownload} style={{ cursor: 'pointer' }} />
                    <Bookmark size={24} className="action-icon" style={{ cursor: 'pointer' }} />
                </div>
            </div>

            {/* Content */}
            <div className="post-content" style={{ padding: '0 1rem 1.5rem' }}>
                <div style={{ marginBottom: '0.5rem', fontWeight: '600' }}>{likesCount} likes</div>

                <p style={{ margin: 0, lineHeight: '1.5', color: '#334155' }}>
                    <span style={{ fontWeight: '600', marginRight: '0.5rem' }}>{post.user?.fullName}</span>
                    {post.caption}
                </p>

                {post.category && (
                    <span style={{
                        display: 'inline-block',
                        marginTop: '0.8rem',
                        fontSize: '0.8rem',
                        padding: '0.2rem 0.8rem',
                        background: '#ecfdf5',
                        color: '#10b981',
                        borderRadius: '20px'
                    }}>
                        #{post.category}
                    </span>
                )}
            </div>


            {/* Comment Section */}
            {
                showComments && (
                    <div style={{ padding: '0 1rem 1rem', borderTop: '1px solid #f1f5f9' }}>
                        <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem', paddingTop: '1rem' }}>
                            {comments.length > 0 ? (
                                comments.map(comment => (
                                    <div key={comment.id} style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        <span style={{ fontWeight: '600', marginRight: '0.5rem' }}>
                                            {comment.user?.fullName || 'User'}
                                        </span>
                                        <span style={{ color: '#334155' }}>{comment.content}</span>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontStyle: 'italic' }}>No comments yet.</p>
                            )}
                        </div>

                        <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                placeholder="Add a comment..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                style={{
                                    flex: 1,
                                    padding: '0.5rem 1rem',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '20px',
                                    fontSize: '0.9rem',
                                    outline: 'none'
                                }}
                            />
                            <button
                                type="submit"
                                disabled={!newComment.trim()}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: newComment.trim() ? '#10b981' : '#cbd5e1',
                                    cursor: newComment.trim() ? 'pointer' : 'default',
                                    padding: '0.5rem'
                                }}
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </div>
                )
            }
        </div >
    );
};

export default PostCard;
