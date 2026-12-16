# Portofolio Web Spring Boot & RESTful API

Aplikasi web portofolio pribadi berbasis **Spring Boot MVC (Thymeleaf)** dan **RESTful API (JSON)** untuk tugas mata kuliah Pemrograman Terapan (Semester 3) — Politeknik Kelapa Sawit Citra Widya Edukasi.

## Identitas

- **Nama:** Felich Pehagasa Ginting
- **NIM:** 202515026
- **Program Studi:** D4 Teknologi Rekayasa Perangkat Lunak

## Teknologi & Dependensi

- Java 21 (compile target), Maven Wrapper (`mvnw` / `mvnw.cmd`)
- Spring Boot `4.2.0`
  - `spring-boot-starter-webmvc`
  - `spring-boot-starter-thymeleaf`
  - `spring-boot-starter-validation`
- Penyimpanan in-memory (`List`) di `PortfolioService`

## Cara Menjalankan Aplikasi

Pastikan `JAVA_HOME` mengarah ke JDK 21+ (atau JDK 17+), lalu jalankan dari root proyek:

```powershell
# PowerShell (Windows)
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"
.\mvnw.cmd spring-boot:run
```

```bash
# Linux / macOS
./mvnw spring-boot:run
```

Aplikasi berjalan di `http://localhost:8080`.

> **Catatan:** Jika port `8080` sedang dipakai oleh layanan lain di mesin lokal, hentikan layanan tersebut atau jalankan sementara dengan override port, misalnya `.\mvnw.cmd spring-boot:run "-Dspring-boot.run.arguments=--server.port=8081"`.

## Menjalankan Pengujian (Unit & Integration Test)

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"
.\mvnw.cmd test
```

## Daftar Endpoint

| Method | Endpoint | Deskripsi | Status HTTP |
|---|---|---|---|
| `GET` | `/` | Halaman portofolio HTML (Thymeleaf) | `200` |
| `GET` | `/api/profile` | Data profil mahasiswa (JSON) | `200` |
| `GET` | `/api/skills` | Daftar keahlian (JSON) | `200` |
| `GET` | `/api/projects` | Daftar proyek (JSON) | `200` |
| `GET` | `/api/projects/{id}` | Detail proyek berdasarkan ID | `200` / `404` |
| `POST` | `/api/projects` | Tambah proyek baru (`@Valid`) | `201` / `400` |
| `PUT` | `/api/projects/{id}` | Ubah proyek berdasarkan ID (`@Valid`) | `200` / `400` / `404` |
| `DELETE` | `/api/projects/{id}` | Hapus proyek berdasarkan ID | `204` / `404` |
| `POST` | `/api/contact` | Kirim pesan kontak (`@Valid`) | `201` / `400` |

## Pengujian dengan HTTPie CLI

```bash
# Membaca data
http --print=hb GET :8080/
http GET :8080/api/profile
http GET :8080/api/skills
http GET :8080/api/projects
http GET :8080/api/projects/1

# Tambah, ubah, hapus, dan kontak
http POST :8080/api/projects judul="Sistem Absensi" deskripsi="Absensi berbasis web" teknologi="Spring Boot"
http PUT :8080/api/projects/1 judul="Judul Baru" deskripsi="Diperbarui" teknologi="Java"
http DELETE :8080/api/projects/1
http POST :8080/api/contact nama="Budi" email="budi@example.com" pesan="Halo"

# Uji kasus gagal (404 & 400)
http GET :8080/api/projects/999
http POST :8080/api/contact nama="" email="salah" pesan=""
```
