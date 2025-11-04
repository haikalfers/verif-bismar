# 🧾 Sistem Verifikasi Sertifikat – PT Indo Bismar

![Next.js](https://img.shields.io/badge/Frontend-Next.js-blue?logo=nextdotjs)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green?logo=nodedotjs)
![Express](https://img.shields.io/badge/API-Express-lightgrey?logo=express)
![License](https://img.shields.io/badge/License-Private-red)

Aplikasi ini digunakan untuk **memverifikasi keaslian sertifikat** yang diterbitkan oleh **PT Indo Bismar**.  
Sistem membantu pengguna memeriksa keabsahan sertifikat dengan cepat melalui halaman web.

---

## 🧩 Struktur Project
```
indo-bismar-verifikasi/
├── backend/     # API & logic server (Node.js + Express)
└── frontend/    # Tampilan web (Next.js)
```

---

## ⚙️ Teknologi yang Digunakan
| Bagian | Teknologi |
|---------|------------|
| **Frontend** | Next.js, React, Tailwind CSS |
| **Backend** | Node.js, Express.js, MongoDB / MySQL |
| **Tools** | Git, npm / yarn, dotenv, REST API |

---

## 🚀 Cara Menjalankan Project

### 1. Clone Repository
```bash
git clone https://github.com/USERNAME/indo-bismar-verifikasi.git
cd indo-bismar-verifikasi
```

---

### 2. Setup Backend
Masuk ke folder `backend`:
```bash
cd backend
npm install
```

Buat file `.env` di dalam folder `backend`:
```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

Jalankan server:
```bash
npm run dev
```
Server akan berjalan di `http://localhost:5000`

---

### 3. Setup Frontend
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```
Frontend akan berjalan di `http://localhost:3000`

---

## 🔗 Integrasi Frontend & Backend
Frontend memanggil API backend untuk memverifikasi data sertifikat.  
Contoh request di Next.js:
```js
const res = await fetch("http://localhost:5000/api/verifikasi?nomor=ABC123");
const data = await res.json();
```

Contoh response:
```json
{
  "status": "valid",
  "nama": "Budi Santoso",
  "sertifikat": "Pelatihan Operator Produksi",
  "tanggal": "2024-12-01"
}
```

---

## 📁 .gitignore
Pastikan file sensitif tidak diunggah ke GitHub:
```
# Node modules
backend/node_modules
frontend/node_modules

# Environment
backend/.env
frontend/.env

# Build files
frontend/.next
backend/dist

# Logs
*.log
```

---

## 🧰 Perintah Singkat

| Tujuan | Perintah |
|--------|-----------|
| Jalankan backend | `cd backend && npm run dev` |
| Jalankan frontend | `cd frontend && npm run dev` |
| Commit perubahan | `git add . && git commit -m "update"` |
| Upload ke GitHub | `git push origin main` |

---

## 📸 Preview *(opsional)*
> Tambahkan tangkapan layar halaman verifikasi di sini  
> Contoh:
> - Halaman input nomor sertifikat  
> - Hasil verifikasi valid / tidak valid  

---

## 👨‍💻 Pengembang
- **Haikal** – Fullstack Developer  
- **PT Indo Bismar** – Pemilik sistem dan data sertifikat  

---

## 📜 Lisensi
Aplikasi ini bersifat **privat** dan dikembangkan khusus untuk keperluan internal **PT Indo Bismar**.  
Dilarang menyebarluaskan atau memodifikasi tanpa izin resmi dari pihak terkait.

---

## 💡 Catatan
- Pastikan backend berjalan **terlebih dahulu** sebelum frontend dijalankan.
- Untuk deployment, disarankan:
  - Frontend → [Vercel](https://vercel.com/)
  - Backend → [Render](https://render.com/) atau [Hostinger VPS](https://www.hostinger.co.id/vps)

---

> 🧠 **Dikembangkan oleh:** Haikal  
> Sistem ini dirancang untuk meningkatkan kepercayaan publik terhadap keaslian sertifikat resmi PT Indo Bismar.
