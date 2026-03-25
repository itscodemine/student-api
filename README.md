# Student API Documentation

API sederhana untuk mengelola data mahasiswa yang dibangun menggunakan Node.js dan Express.

## Deskripsi

Proyek ini menyediakan layanan RESTful API untuk melakukan operasi CRUD (Create, Read, Update, Delete) pada data mahasiswa. Data saat ini disimpan secara _in-memory_ (dalam variabel array).

## Prasyarat

- [Node.js](https://nodejs.org/) (versi 18 ke atas disarankan)
- npm (Node Package Manager)

## Instalasi

1. Clone repositori ini atau salin folder proyek.
2. Masuk ke direktori proyek:
   ```bash
   cd student-api
   ```
3. Instal dependensi:
   ```bash
   npm install
   ```

## Menjalankan Aplikasi

### Mode Pengembangan (dengan Auto-reload)

Gunakan perintah ini untuk menjalankan server yang akan otomatis memuat ulang jika ada perubahan kode:

```bash
npm run dev
```

### Mode Produksi

```bash
npm start
```

Server akan berjalan secara default di: `http://localhost:3000`

---

## Dokumentasi Endpoint

### 1. Cek Status API

Mengecek apakah API berjalan dengan baik.

- **URL:** `/`
- **Method:** `GET`
- **Respon Sukses:**
  - **Code:** 200 OK
  - **Konten:** `API Mahasiswa berjalan`

### 2. Ambil Semua Mahasiswa

Mengambil daftar lengkap mahasiswa.

- **URL:** `/students`
- **Method:** `GET`
- **Respon Sukses:**
  - **Code:** 200 OK
  - **Conten:** Array objek mahasiswa
    ```json
    [
      { "id": 1, "nim": "12345001", "nama": "Andi", "jurusan": "Informatika" },
      {
        "id": 2,
        "nim": "12345002",
        "nama": "Budi",
        "jurusan": "Sistem Informasi"
      }
    ]
    ```

### 3. Ambil Mahasiswa Berdasarkan ID

Mengambil detail satu mahasiswa.

- **URL:** `/students/:id`
- **Method:** `GET`
- **Parameter:** `id` (integer)
- **Respon Sukses:**
  - **Code:** 200 OK
  - **Konten:**
    ```json
    {
      "id": 1,
      "nim": "12345001",
      "nama": "Andi",
      "jurusan": "Informatika"
    }
    ```
- **Respon Error:**
  - **Code:** 404 Not Found (Jika ID tidak ada)

### 4. Tambah Mahasiswa Baru

Menambahkan data mahasiswa baru ke daftar.

- **URL:** `/students`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "nim": "12345004",
    "nama": "Citra",
    "jurusan": "Teknik Komputer"
  }
  ```
- **Respon Sukses:**
  - **Code:** 201 Created
  - **Konten:**
    ```json
    {
      "id": 4,
      "nim": "12345004",
      "nama": "Citra",
      "jurusan": "Teknik Komputer"
    }
    ```

### 5. Update Data Mahasiswa

Memperbarui informasi mahasiswa yang sudah ada.

- **URL:** `/students/:id`
- **Method:** `PUT`
- **Parameter:** `id` (integer)
- **Body (JSON):**
  ```json
  {
    "nim": "12345001",
    "nama": "Andi Update",
    "jurusan": "Informatika"
  }
  ```
- **Respon Sukses:**
  - **Code:** 200 OK
  - **Konten:**
    ```json
    {
      "id": 1,
      "nim": "12345001",
      "nama": "Andi Update",
      "jurusan": "Informatika"
    }
    ```

### 6. Hapus Mahasiswa

Menghapus mahasiswa dari daftar.

- **URL:** `/students/:id`
- **Method:** `DELETE`
- **Parameter:** `id` (integer)
- **Respon Sukses:**
  - **Code:** 200 OK
  - **Konten:**
    ```json
    {
      "message": "Mahasiswa berhasil dihapus",
      "deleted": {
        "id": 1,
        "nim": "12345001",
        "nama": "Andi",
        "jurusan": "Informatika"
      }
    }
    ```

---

## Struktur Proyek

- `src/app.js`: Entry point aplikasi.
- `src/routes/`: Definisi rute API.
- `src/controllers/`: Logika bisnis/kontroler.
- `src/data/`: Data statis mahasiswa.
- `src/utils/`: Fungsi pembantu (ID generator).
