import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Post.css';

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // Replace this URL with your actual API endpoint
                const response = await fetch('/api/post');
                if (!response.ok) {
                    throw new Error('Failed to fetch posts');
                }
                const data = await response.json();
                setPosts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) return <div className="loading">Loading posts...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="posts-container">
            <h1>Latest Posts</h1>
            <div className="posts-grid">
                {posts.map((post) => (
                    <article key={post.id} className="post-card">
                        <h2 className="post-title">{post.title}</h2>
                        <p className="post-body">
                            {post.body.length > 100
                                ? `${post.body.substring(0, 100)}...`
                                : post.body}
                        </p>
                        <div className="post-footer">
                            <span className="post-id">Post ID: {post.id}</span>
                            <Link to={`/post/${post.id}`} className="read-more">
                                Read More
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Posts;