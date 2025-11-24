# Article Frontend

Frontend ini dibuat menggunakan **React.js** untuk mengelola artikel, mendukung CRUD, dan menampilkan foto dari backend Go.

## Prasyarat

1. Node.js & npm terinstall di komputer
2. Backend Go sudah berjalan di `http://localhost:8080`
3. Backend sudah mendukung CORS dan Basic Auth

## Struktur Folder

article-frontend/
├── package.json
├── public/
│ └── index.html
└── src/
├── App.js
├── App.css
└── index.js


## Instalasi

1. Clone atau unzip project frontend
2. Masuk ke folder frontend:

```bash
cd article-frontend
npm install
npm start
```
##Konfigurasi di src/App.js
const BASE_URL = "http://localhost:8080"; // URL backend
const AUTH = { username: "admin", password: "admin123" }; // Basic Auth backend
