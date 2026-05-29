import React from 'react';

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      {post.image && <img src={post.image} alt={post.title} className="post-image" />}
      <div className="post-content">
        <span className="post-category">{post.category}</span>
        <h3 className="post-title">{post.title}</h3>
        <p className="post-date">{new Date(post.created_at).toLocaleDateString('uk-UA')}</p>
        <p className="post-desc">{post.short_description}</p>
      </div>
    </div>
  );
};

export default PostCard;
