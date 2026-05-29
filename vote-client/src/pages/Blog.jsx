import React, { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import { fetchPosts } from '../api';

const Blog = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts().then(data => setPosts(data));
  }, []);

  return (
    <div className="container">
      <section className="hero">
        <h1>Український блог</h1>
        <p>Дізнавайтесь про найцікавіші новини, технології та лайфстайл.</p>
        <button className="primary-btn">Читати статті</button>
      </section>

      <div className="posts-grid">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Blog;
