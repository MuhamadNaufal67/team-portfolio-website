# Team Portfolio Website

Tugas besar mata kuliah UI Lanjut: website portofolio kelompok enam orang yang menampilkan profil tim dan proyek yang telah dikerjakan.

- Frontend: Vue 3 + Vite, Vue Router, Vitest (dengan Vue Test Utils)
- Board Jira: https://poetracucut24.atlassian.net/jira/software/projects/SCRUM/boards/1/backlog

## Struktur Repo

```
team-portfolio-website/
├─ frontend/              aplikasi web
│  ├─ src/
│  │  ├─ components/      komponen bersama: Navbar, Footer, PageHero, MemberCard, PlaceholderPanel
│  │  ├─ views/           satu file per halaman: Home, About, Showcase, Project Detail, Contact, 404
│  │  ├─ data/            data statis (members.js: isi kartu anggota di Home)
│  │  ├─ config/          identitas situs dan daftar menu navigasi (site.js)
│  │  ├─ composables/     logika reusable (useFetch: status loading / error / empty)
│  │  ├─ services/        pemanggilan API (api.js)
│  │  ├─ router/          definisi route
│  │  └─ style.css        design tokens (warna, font, jarak, radius) dan kelas dasar (.btn, .container, ...)
│  ├─ tests/              unit test, susunan foldernya mengikuti src/
│  └─ .env.example        contoh konfigurasi (VITE_API_BASE_URL)
├─ backend/               belum ada kode; baru README berisi endpoint yang dibutuhkan frontend (SCRUM-38)
└─ docs/                  dokumen perencanaan
```

`PlaceholderPanel` adalah kotak "Sedang disiapkan" untuk konten yang belum dikerjakan. Hapus dari view saat tiketnya selesai.

## Menjalankan Frontend

Dicek dengan Node.js 22 dan npm 10.

```bash
cd frontend
npm install
cp .env.example .env     # PowerShell: Copy-Item .env.example .env
npm run dev              # buka http://localhost:5173
```

| Perintah | Fungsi |
|---|---|
| `npm test` | Menjalankan semua unit test sekali |
| `npm run test:watch` | Menjalankan test ulang otomatis setiap file berubah |
| `npm run build` | Build produksi ke `frontend/dist/` |
| `npm run dev -- --host` | Dev server yang bisa dibuka dari HP di jaringan Wi-Fi yang sama |

Saat memakai `--host`, buka alamat **Network** di HP. Kalau muncul beberapa, pilih yang berlabel Wi-Fi (bukan VirtualBox/VMware).

Base URL API dibaca dari `VITE_API_BASE_URL` di `.env`. Daftar endpoint ada di [backend/README.md](backend/README.md).

## Alur Git

| Branch | Fungsi |
|---|---|
| `main` | Selalu stabil, siap demo. Hanya menerima merge dari `dev`. |
| `dev` | Integrasi semua fitur. Target PR dari feature branch. |
| `feature/SCRUM-xx-nama-singkat` | Satu branch per tiket Jira, dibuat dari `dev`. |

1. Buat branch dari `dev`: `git checkout dev && git pull && git checkout -b feature/SCRUM-19-navbar`
2. Commit kecil dan sering. Pesan commit diawali kunci tiket: `SCRUM-17: design tokens`
3. Push, lalu buka Pull Request **ke `dev`, bukan ke `main`**. Jangan push langsung ke `dev` atau `main`.
4. Judul PR juga memuat kunci tiket. Minimal satu anggota lain mereview sebelum merge.
5. Perubahan yang menyentuh `frontend/` dan `backend/` sekaligus cukup dalam satu PR.

Kunci tiket di nama branch, pesan commit, dan judul PR membuat semuanya muncul di panel Development pada tiket Jira.

## Aturan UI

- Semua warna, font, jarak, dan radius memakai token di `frontend/src/style.css` (contoh: `var(--color-ink)`, `var(--space-4)`, `var(--radius-md)`). Jangan menulis nilai mentah seperti `#231a14` di komponen; kalau butuh nilai baru, tambahkan dulu sebagai token.
- Target sentuh (link, tombol) minimal 44px: pakai `var(--tap-min)`.
- Kontras teks minimal 4.5:1 terhadap latarnya, termasuk teks di atas gradient hero.
- Pakai komponen bersama (`Navbar`, `Footer`, `PageHero`, `MemberCard`) dan kelas `.btn` (`.btn--primary`, `.btn--ghost`), jangan membuat versi baru.
- Cek tampilan di lebar 360px sebelum membuat PR.

## Konvensi Vue

- Komponen memakai `<script setup>`, nama file PascalCase (`ProjectCard.vue`).
- Props dengan `defineProps`, event dengan `defineEmits` (contoh: emit `click`, bukan prop `onClick`).
- Import memakai alias `@/` (contoh: `import { useFetch } from '@/composables/useFetch'`).
- Pemanggilan API hanya lewat `src/services/api.js`; status loading/error/empty lewat `useFetch`.

## Checklist Sebelum Membuat PR

- [ ] `npm test` lulus
- [ ] `npm run build` lulus
- [ ] Tampilan dicek di lebar 360px dan desktop
- [ ] Tidak ada warna mentah baru di komponen (semua lewat token)
- [ ] Tidak ada file `.env` atau folder `node_modules` di commit

## Pembagian Fitur (PIC)

| Fitur | Lokasi | PIC |
|---|---|---|
| Home | `/` | Ibnu |
| About Team | `/about` | Zabila |
| Showcase | `/projects` | Damara |
| Project Detail | `/projects/:id` | Salsa |
| Backend API dan deploy | `backend/` | Naufal |
| Contact dan integrasi API | `/contact` | Sela |
