import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Post.css';

const Post = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch post');
                }
                const data = await response.json();
                setPost(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchPost();
        }
    }, [id]);

    if (loading) return <div className="loading">Loading post...</div>;
    if (error) return <div className="error">Error: {error}</div>;
    if (!post) return <div className="not-found">Post not found</div>;

    return (
        <div className="post-page">
            <article className="post-card single-post">
                <h1 className="post-title">{post.title}</h1>
                <p className="post-body">{post.body}</p>
                <div className="post-footer">
                    <span className="post-id">Post ID: {post.id}</span>
                    <button
                        className="back-button"
                        onClick={() => window.history.back()}
                    >
                        ← Back to Posts
                    </button>
                </div>
            </article>
        </div>
    );
};

export default Post;