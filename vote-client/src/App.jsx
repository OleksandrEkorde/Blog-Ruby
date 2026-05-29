import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Blog from './pages/Blog';
import Admin from './pages/Admin';
import AdminPostForm from './pages/AdminPostForm';
import './index.css';

function App() {
  return (
    <Router>
      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo">УкрБлог</Link>
          <nav>
            <Link to="/">Головна</Link>
            <Link to="/admin" className="admin-btn">Адмін-панель</Link>
          </nav>
        </div>
      </header>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Blog />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/new" element={<AdminPostForm />} />
          <Route path="/admin/edit/:id" element={<AdminPostForm />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 УкрБлог. Всі права захищені.</p>
        </div>
      </footer>
    </Router>
  );
}

export default App;
