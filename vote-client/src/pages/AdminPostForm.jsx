import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchPost, createPost, updatePost } from '../api';

const AdminPostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', category: '', short_description: '', full_text: '', image: ''
  });

  useEffect(() => {
    if (id) {
      fetchPost(id).then(data => setFormData(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await updatePost(id, formData);
    } else {
      await createPost({ post: formData });
    }
    navigate('/admin');
  };

  return (
    <div className="container form-container">
      <h2>{id ? 'Редагувати пост' : 'Новий пост'}</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input type="text" name="title" placeholder="Назва" value={formData.title} onChange={handleChange} required />
        <input type="text" name="category" placeholder="Категорія" value={formData.category} onChange={handleChange} required />
        <input type="text" name="image" placeholder="URL зображення" value={formData.image} onChange={handleChange} />
        <textarea name="short_description" placeholder="Короткий опис" value={formData.short_description} onChange={handleChange} required />
        <textarea name="full_text" placeholder="Повний текст" value={formData.full_text} onChange={handleChange} required rows="8" />
        <button type="submit" className="primary-btn">Зберегти</button>
      </form>
    </div>
  );
};

export default AdminPostForm;
