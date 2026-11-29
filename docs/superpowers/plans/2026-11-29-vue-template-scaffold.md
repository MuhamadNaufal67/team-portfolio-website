# Vue Template Scaffold Implementation Plan

**Goal:** Menyediakan template Vue 3 untuk Team Portfolio Website yang siap dikerjakan paralel oleh tim.

**Architecture:** Satu repo, dua folder (`frontend/`, `backend/`) pada branch yang sama. Frontend Vue 3 + Vite + Vue Router; state dengan `ref`/composable; semua data lewat `services/api.js` dan `useFetch`.

**Tech Stack:** Vue 3, Vite, Vue Router, Vitest, Vue Test Utils, jsdom.

**Spec:** Disepakati di percakapan (brief Week 08 + Jira SCRUM-11); tidak ada file spec terpisah.

## Global Constraints

- Struktur folder mengikuti SCRUM-11, disesuaikan ke Vue: `pages/` jadi `views/`, `hooks/` jadi `composables/`.
- Branch: `main`, `dev`, `feature/SCRUM-xx-nama`; PR wajib.
- Base URL API dari `.env` (`VITE_API_BASE_URL`); `.env` tidak boleh di-commit.
- Template tidak memuat komponen atau isi halaman final (jatah SCRUM-19, 22, 26, 28).

## Review Focus

- `useFetch` dipanggil ulang setelah error: error lama harus hilang.
- Respons array kosong menghasilkan `isEmpty` true, bukan error.
- URL tidak dikenal menampilkan halaman 404, bukan halaman kosong.

---

### Task 1: Scaffold dan tooling
- [x] Buat `frontend/` dengan Vite template Vue, pasang `vue-router`, `vitest`, `@vue/test-utils`, `jsdom`.
- [x] Alias `@` ke `src`, environment test `jsdom`.

### Task 2: `useFetch` (TDD)
- [x] Test: loading lalu data, error, isEmpty, retry (`tests/composables/useFetch.test.js`).
- [x] Implement `useFetch(fetcher)` di `src/composables/useFetch.js`.

### Task 3: Router dan view placeholder
- [x] Test: tiap path mengarah ke route yang benar (`tests/router.test.js`).
- [x] Route untuk Home, About, Projects, Project Detail (`/projects/:id`), Contact, 404.

### Task 4: Service API, dokumentasi, commit awal
- [x] `src/services/api.js` dengan endpoint SCRUM-38, `.env.example`.
- [x] `README.md`, `backend/README.md`, `.gitignore`.
- [ ] Commit awal di `main`, buat `dev`, push setelah repo GitHub kosong tersedia.
