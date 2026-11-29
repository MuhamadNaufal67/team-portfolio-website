# Backend

Folder ini disiapkan untuk API (SCRUM-38). Stack dan isinya ditentukan oleh PIC SCRUM-38.

Endpoint yang dibutuhkan frontend:

| Method | Path | Keterangan |
|---|---|---|
| GET | `/api/projects` | Daftar proyek |
| GET | `/api/projects/{id}` | Detail proyek |
| GET | `/api/members` | Daftar anggota tim |
| POST | `/api/contact` | Kirim pesan dari form kontak |

Base URL dibaca frontend dari `VITE_API_BASE_URL` (lihat `frontend/.env.example`).
