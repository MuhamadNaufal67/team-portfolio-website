# Team Portfolio Website

Tugas Besar UI Lanjut: website portofolio kelompok yang menampilkan profil tim dan proyek-proyek yang telah dikerjakan.

Board Jira: https://poetracucut24.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog

## Struktur Repo

```
team-portfolio-website/
├─ frontend/   Vue 3 + Vite + Vue Router + Vitest
│  ├─ src/
│  │  ├─ components/    komponen reusable (Navbar, Footer, Button, ProjectCard, ProfileCard, Modal, ...)
│  │  ├─ views/         halaman (Home, About, Showcase, Detail, Contact, 404)
│  │  ├─ composables/   logika reusable (useFetch: loading / error / empty)
│  │  ├─ services/      pemanggilan API (api.js)
│  │  ├─ router/        definisi route
│  │  └─ assets/        gambar dan aset statis
│  └─ tests/            unit test (Vitest + Vue Test Utils)
└─ backend/             API (stack ditentukan PIC SCRUM-38)
```

## Menjalankan Frontend

```bash
cd frontend
cp .env.example .env     # sesuaikan VITE_API_BASE_URL
npm install
npm run dev              # development
npm test                 # unit test
npm run build            # build produksi
```

## Aturan Git

| Branch | Fungsi |
|---|---|
| `main` | Selalu stabil, siap demo. Hanya menerima merge dari `dev`. |
| `dev` | Integrasi semua fitur. Target PR dari feature branch. |
| `feature/SCRUM-xx-nama-singkat` | Satu branch per tiket Jira (contoh: `feature/SCRUM-19-navbar`). |

1. Buat branch dari `dev`: `git checkout dev && git pull && git checkout -b feature/SCRUM-19-navbar`
2. Commit kecil dan sering, cantumkan kunci tiket di pesan: `SCRUM-19: tambah Navbar responsif`
3. Push, lalu buka **Pull Request ke `dev`**. PR wajib (tidak push langsung ke `dev` / `main`).
4. Minimal 1 anggota lain mereview sebelum merge.
5. Perubahan yang menyentuh `frontend/` dan `backend/` sekaligus cukup dalam satu PR.

## Konvensi Vue

- Komponen: `<script setup>`, nama file PascalCase (`ProjectCard.vue`).
- Props didefinisikan dengan `defineProps`, event dengan `defineEmits` (contoh: emit `click`, bukan prop `onClick`).
- Import memakai alias `@/` (contoh: `import { useFetch } from '@/composables/useFetch'`).
- Pemanggilan API hanya lewat `src/services/api.js`; status loading/error/empty lewat `useFetch`.
