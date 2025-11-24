import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const BASE_URL = "http://localhost:8080"; // backend
const AUTH = { username: "admin", password: "admin123" };

function ArticleList({ onEdit, refreshKey }) {
  const [articles, setArticles] = useState([]);
  
  useEffect(() => { fetchArticles(); }, [refreshKey]);

  const fetchArticles = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/articles`, { auth: AUTH });
      setArticles(res.data);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus artikel ini?")) return;
    try {
      await axios.delete(`${BASE_URL}/articles/${id}`, { auth: AUTH });
      fetchArticles();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="article-list">
      <h2>Daftar Artikel</h2>
      {articles.map((a) => (
        <div key={a.id} className="article-card">
          <h3>{a.title}</h3>
          <p>{a.content}</p>
          <div className="photos">
            {a.photos?.map((p) =>
              p.url ? <img key={p.id} src={`${BASE_URL}/${p.url}`} alt="article" width={100} /> : null
            )}
          </div>
          <button onClick={() => onEdit(a)}>Edit</button>
          <button onClick={() => handleDelete(a.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

function ArticleForm({ article, onSuccess, onCancel }) {
  const [title, setTitle] = useState(article?.title || "");
  const [content, setContent] = useState(article?.content || "");
  const [photos, setPhotos] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);

    // append semua foto
    for (let i = 0; i < photos.length; i++) {
      formData.append("photos", photos[i]);
    }

    try {
      if (article) {
        await axios.put(`${BASE_URL}/articles/${article.id}`, formData, { auth: AUTH });
      } else {
        await axios.post(`${BASE_URL}/articles`, formData, { auth: AUTH });
      }
      onSuccess();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Gagal menyimpan artikel");
    }
  };

  return (
    <form className="article-form" onSubmit={handleSubmit}>
      <h2>{article ? "Update Artikel" : "Tambah Artikel"}</h2>
      <input type="text" placeholder="Judul" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Konten" value={content} onChange={(e) => setContent(e.target.value)} required />
      <input type="file" multiple onChange={(e) => setPhotos(e.target.files)} />
      <div className="form-buttons">
        <button type="submit">{article ? "Update" : "Create"}</button>
        {article && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

function App() {
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => { setEditing(null); setRefreshKey((prev) => prev + 1); };
  const handleCancel = () => setEditing(null);

  return (
    <div className="App">
      <h1>Article Manager</h1>
      <ArticleForm article={editing} onSuccess={handleSuccess} onCancel={handleCancel} />
      <ArticleList onEdit={setEditing} refreshKey={refreshKey} />
    </div>
  );
}

export default App;
