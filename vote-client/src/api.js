const API_URL = 'http://localhost:3000/api/v1';

export const fetchPosts = () => fetch(`${API_URL}/posts`).then(res => res.json());
export const fetchPost = (id) => fetch(`${API_URL}/posts/${id}`).then(res => res.json());
export const createPost = (data) => fetch(`${API_URL}/posts`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
}).then(res => res.json());
export const updatePost = (id, data) => fetch(`${API_URL}/posts/${id}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
}).then(res => res.json());
export const deletePost = (id) => fetch(`${API_URL}/posts/${id}`, {
  method: 'DELETE'
});
