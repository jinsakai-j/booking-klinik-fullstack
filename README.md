# Booking Klinik Sejahtera

Aplikasi untuk mengelola janji temu pasien di klinik. Pasien bisa membuat
janji temu baru, mengubah jadwal yang sudah dibuat, dan melihat daftar
janji temu yang terdaftar.

Project ini adalah lanjutan dari tugas web sebelumnya, sekarang aplikasinya
dibagi jadi dua bagian:

- `frontend/`, aplikasi React (Vite) yang menampilkan halaman booking
- `backend/`, API NestJS yang mengelola data janji temu

Data utama yang dikelola adalah janji temu, isinya data pasien (nama, nomor
HP) dan data appointment (dokter, tanggal, jam, keluhan, status).

## Fitur

- Menampilkan daftar janji temu dari API
- Menambah janji temu baru lewat form
- Mengubah janji temu, form otomatis terisi data lama
- Menghapus janji temu dengan konfirmasi
- Ringkasan jumlah janji temu, konfirmasi, dan menunggu
- Validasi input di backend dan pesan error kalau data tidak ditemukan
  atau jadwal dokter bentrok

## Struktur folder

```
booking-klinik-fullstack/
├─ frontend/          aplikasi React (Vite)
│  └─ src/
│     ├─ components/  komponen tampilan
│     ├─ data/        data dokter
│     └─ services/    pemanggilan API janji temu
├─ backend/           API NestJS
│  ├─ prisma/         schema, migrasi, dan seed
│  └─ src/
│     ├─ janji-temu/  module, controller, service, dto, entity
│     └─ prisma/      PrismaService (provider global)
└─ docs/screenshots/  screenshot pengujian dan integrasi
```

## Teknologi

- Frontend: React, Vite, CSS
- Backend: NestJS, TypeScript, class-validator
- Database: PostgreSQL lokal, diakses lewat Prisma ORM

## Cara menjalankan

Siapkan PostgreSQL lokal dulu dan buat database `booking_klinik`.
Salin `backend/.env.example` jadi `backend/.env`, lalu isi `DATABASE_URL`
sesuai username dan password Postgres masing-masing.

Jalankan backend dulu:

```bash
cd backend
npm install
npx prisma migrate dev
npm run seed
npm run start:dev
```

Lalu frontend di terminal lain:

```bash
cd frontend
npm install
npm run dev
```

Backend jalan di http://localhost:3000 dan frontend di
http://localhost:5173. Data janji temu disimpan permanen di PostgreSQL,
jadi tetap ada walaupun backend di-restart.

## Endpoint API

| Method | Endpoint         | Keterangan                                              |
| ------ | ---------------- | ------------------------------------------------------- |
| GET    | `/janji-temu`    | Ambil semua janji temu                                  |
| GET    | `/janji-temu/:id`| Ambil satu janji temu, 404 kalau tidak ada              |
| GET    | `/janji-temu/statistik` | Statistik jumlah janji temu per status           |
| POST   | `/janji-temu`    | Tambah janji temu, 400 kalau tidak valid, 409 kalau bentrok |
| PATCH  | `/janji-temu/:id`| Ubah janji temu, 404 kalau tidak ada                     |
| DELETE | `/janji-temu/:id`| Hapus janji temu, 404 kalau tidak ada                    |

Validasi yang dipakai di DTO:

- `namaPasien` minimal 3 karakter
- `noHp` diawali 08 dan 10 sampai 13 digit
- `dokter` minimal 3 karakter
- `tanggal` format `YYYY-MM-DD`
- `jam` format `HH.MM`
- `keluhan` minimal 5 karakter
- `status` opsional, isinya `Menunggu` atau `Konfirmasi`

## Screenshot pengujian endpoint

Pengujian pakai REST Client di VS Code, file request-nya ada di
`backend/janji-temu.http`.

### GET semua janji temu

![GET semua janji temu](docs/screenshots/tugas9/01-get-semua-janji-temu.png)

### GET satu janji temu

![GET satu janji temu](docs/screenshots/tugas9/02-get-janji-temu-id-1.png)

### GET janji temu yang tidak ada (404)

![GET janji temu 404](docs/screenshots/tugas9/03-get-janji-temu-404.png)

### POST tambah janji temu (201)

![POST janji temu](docs/screenshots/tugas9/04-post-janji-temu-201.png)

### POST data tidak valid (400)

![POST validasi 400](docs/screenshots/tugas9/05-post-validasi-400.png)

### POST jadwal bentrok (409)

![POST konflik 409](docs/screenshots/tugas9/06-post-jadwal-bentrok-409.png)

### PATCH ubah janji temu (200)

![PATCH janji temu](docs/screenshots/tugas9/07-patch-janji-temu-200.png)

### PATCH janji temu yang tidak ada (404)

![PATCH janji temu 404](docs/screenshots/tugas9/08-patch-janji-temu-404.png)

### DELETE hapus janji temu (200)

![DELETE janji temu](docs/screenshots/tugas9/09-delete-janji-temu-200.png)

### DELETE janji temu yang sudah dihapus (404)

![DELETE janji temu 404](docs/screenshots/tugas9/10-delete-janji-temu-404.png)

## Screenshot integrasi frontend

### Halaman utama, data diambil dari API

![Halaman utama](docs/screenshots/tugas9/integrasi/01-halaman-utama-data-api.png)

### Form tambah janji temu

![Form tambah](docs/screenshots/tugas9/integrasi/02-form-tambah-janji.png)

### Hasil tambah janji temu

![Hasil tambah](docs/screenshots/tugas9/integrasi/03-hasil-tambah-janji.png)

### Form ubah janji temu, data lama otomatis terisi

![Form ubah](docs/screenshots/tugas9/integrasi/04-form-ubah-janji.png)

### Hasil ubah janji temu

![Hasil ubah](docs/screenshots/tugas9/integrasi/05-hasil-ubah-janji.png)

### Hasil hapus janji temu

![Hasil hapus](docs/screenshots/tugas9/integrasi/06-hasil-hapus-janji.png)

## Tugas 10 - REST API + PostgreSQL + Prisma

Penyimpanan data dipindah dari array memori ke PostgreSQL. Model utamanya
cuma satu, `JanjiTemu`, field-nya disesuaikan dengan data janji temu klinik.
Migrasi awal dijalankan pakai `npx prisma migrate dev`, lalu tabelnya diisi
3 data contoh lewat `npm run seed`. `PrismaService` dibuat sebagai provider
global dan dipakai di `JanjiTemuService` — kode controller nggak diubah.

### Migrasi awal dan tabel di database

![Migrasi awal](docs/screenshots/tugas10/01-migrasi-awal-dan-tabel-database.png)

### Seed data janji temu

![Seed data](docs/screenshots/tugas10/02-seed-data-janji-temu.png)

### Pengujian endpoint dengan Prisma

Masih pakai REST Client, request-nya ada di `backend/janji-temu.http`.

#### GET semua janji temu

![GET semua](docs/screenshots/tugas10/03-get-semua-janji-temu.png)

#### GET satu janji temu

![GET satu](docs/screenshots/tugas10/04-get-satu-janji-temu.png)

#### GET janji temu tidak ada (404)

![GET 404](docs/screenshots/tugas10/05-get-tidak-ditemukan-404.png)

#### Statistik jumlah janji temu per status

![Statistik](docs/screenshots/tugas10/06-statistik-janji-temu.png)

#### POST tambah janji temu (201)

![POST 201](docs/screenshots/tugas10/07-post-janji-temu-201.png)

#### POST data tidak valid (400)

![POST 400](docs/screenshots/tugas10/08-post-validasi-400.png)

#### POST jadwal dokter bentrok (409)

![POST 409](docs/screenshots/tugas10/09-post-jadwal-bentrok-409.png)

#### PATCH ubah janji temu (200)

![PATCH 200](docs/screenshots/tugas10/10-patch-janji-temu-200.png)

#### PATCH janji temu tidak ada (404)

![PATCH 404](docs/screenshots/tugas10/11-patch-tidak-ditemukan-404.png)

#### DELETE hapus janji temu (200)

![DELETE 200](docs/screenshots/tugas10/12-delete-janji-temu-200.png)

#### DELETE janji temu yang sudah dihapus (404)

![DELETE 404](docs/screenshots/tugas10/13-delete-tidak-ditemukan-404.png)

### Bukti data tersimpan permanen

Data "Bukti Permanen" dibuat lewat POST, backend di-restart, lalu diambil
lagi dengan GET — datanya masih ada.

![POST bukti persistence](docs/screenshots/tugas10/14-post-bukti-persistence.png)

![Data setelah restart](docs/screenshots/tugas10/15-data-tetap-ada-setelah-restart.png)

### Tampilan desktop

![Tampilan desktop](docs/screenshots/tugas10/16-tampilan-desktop.png)

### Tampilan mobile

![Tampilan mobile](docs/screenshots/tugas10/17-tampilan-mobile.png)

## Tugas 11 - JWT Auth + Keamanan Dasar

Auth ditambahkan di `backend/src/auth/`. Registrasi menyimpan password sebagai
hash bcrypt (`bcrypt.hash(password, 10)`), login memverifikasi dengan
`bcrypt.compare()` lalu menerbitkan JWT memakai `JWT_SECRET` dan berlaku 1 jam.
Token dikirim lewat header `Authorization: Bearer <accessToken>`.

`JwtAuthGuard` dipasang di `janji-temu.controller.ts`, jadi semua endpoint janji
temu butuh token — tanpa token atau token salah/kedaluwarsa dapat `401`.
Frontend menyimpan token di `localStorage`, otomatis menyisipkan header Bearer
di `services/janjiTemu.js`, dan logout otomatis kalau dapat `401`.

Keamanan dasar: `app.use(helmet())` di `main.ts` menambahkan header
Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, dan lain-lain.
`ThrottlerModule` + `@Throttle` membatasi login jadi 5 permintaan per menit,
permintaan ke-6 dapat `429 Too Many Requests`. CORS dibatasi ke
`http://localhost:5173`.

Mitigasi singkat: SQL Injection dicegah karena semua query lewat Prisma
(parameterized, nggak ada concat SQL manual) dan DTO memakai
`forbidNonWhitelisted`; XSS dicegah oleh escaping React dan header CSP helmet;
CSRF dicegah karena token dikirim lewat header (bukan cookie) dan CORS dibatasi
ke origin frontend.

### Endpoint auth

| Method | Endpoint         | Keterangan                                      |
| ------ | ---------------- | ----------------------------------------------- |
| POST   | `/auth/register` | Daftar akun, password di-hash bcrypt             |
| POST   | `/auth/login`    | Login, mengembalikan `accessToken` (JWT, 1 jam)  |

File request REST Client-nya ada di `backend/auth.http`. Untuk menjalankan,
tambahkan `JWT_SECRET` di `backend/.env` (contoh ada di `.env.example`).

### Dokumen tugas

[Download PDF laporan Tugas 11](docs/Tugas11-JWT-Auth-Keamanan-Dasar.pdf)

### Halaman login frontend

![Halaman login](docs/screenshots/tugas11/01-halaman-login.png)

### Login API mengembalikan accessToken

![Login accessToken](docs/screenshots/tugas11/01-login-access-token.png)

### Password tersimpan sebagai hash bcrypt

![Hash bcrypt](docs/screenshots/tugas11/05-password-terhash-di-database.png)

### Endpoint privat tanpa token (401)

![401 tanpa token](docs/screenshots/tugas11/02-401-tanpa-token.png)

### Endpoint privat dengan Bearer token (200)

![200 bearer token](docs/screenshots/tugas11/03-200-dengan-bearer-token.png)

### Frontend mengirim header Authorization: Bearer

![Header bearer](docs/screenshots/tugas11/07-header-authorization-bearer.png)

### Tampilan frontend setelah login

![Setelah login](docs/screenshots/tugas11/03-tampilan-setelah-login.png)

### Rate limit login (429)

![Rate limit 429](docs/screenshots/tugas11/04-rate-limit-429.png)

### Header keamanan dari helmet

![Header helmet](docs/screenshots/tugas11/06-header-keamanan-helmet.png)

Rajaa Azharul Hanafi - 103022400116
