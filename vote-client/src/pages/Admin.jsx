import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPosts, deletePost } from '../api';

const Admin = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    fetchPosts().then(data => setPosts(data));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей пост?')) {
      await deletePost(id);
      loadPosts();
    }
  };

  return (
    <div className="container">
      <div className="admin-header">
        <h2>Керування постами</h2>
        <Link to="/admin/new" className="primary-btn">Створити пост</Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Назва</th>
            <th>Категорія</th>
            <th>Дата</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.category}</td>
              <td>{new Date(post.created_at).toLocaleDateString('uk-UA')}</td>
              <td>
                <Link to={`/admin/edit/${post.id}`} className="edit-btn">Редагувати</Link>
                <button onClick={() => handleDelete(post.id)} className="delete-btn">Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
