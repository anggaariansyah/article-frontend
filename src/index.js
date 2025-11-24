import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';  // styling utama
import App from './App';  // komponen utama

// ambil element root dari index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// render App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
