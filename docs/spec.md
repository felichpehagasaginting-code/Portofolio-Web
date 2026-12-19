# Spec: Migrasi penyimpanan ke Neon Postgres (Spring Data JPA)

Status: DISETUJUI 2026-12-19 (Flyway + perbaikan CI disetujui user). Implementasi selesai kecuali live check Neon (menunggu kredensial user).

## Masalah, user, metrik sukses
- **Masalah:** data disimpan in-memory di `PortfolioService`. Restart aplikasi menghapus pesan kontak dan perubahan proyek; tidak bisa diakses dari lebih dari satu instance.
- **User:** pemilik portofolio (mengelola proyek via REST) dan pengunjung (melihat profil, keahlian, proyek, mengirim pesan kontak).
- **Metrik sukses:**
  - Data (pesan kontak, project hasil POST/PUT) tetap ada setelah aplikasi di-restart.
  - Kontrak 8 endpoint REST dan tampilan tidak berubah; 7 test yang ada tetap lulus.
  - Request baca normal < 500 ms saat DB Neon sudah aktif (cold start Neon bisa 1–2 detik, dicatat terpisah).

## Scope
**Masuk:**
- Entity JPA untuk `Profile`, `Skill`, `Project`, `ContactMessage` + repository Spring Data.
- `PortfolioService` memakai repository, bukan list in-memory.
- Schema via Flyway (`V1__init.sql`), seeding data awal yang sekarang ada di konstruktor `PortfolioService` lewat initializer idempotent (jalan hanya jika tabel kosong).
- Kredensial lewat environment variable (`DB_URL`, `DB_USER`, `DB_PASSWORD`), dokumentasi di README + `.env.example` (tanpa nilai).
- Profil test H2 in-memory (`MODE=PostgreSQL`) supaya `mvnw test` tidak butuh Neon.
- Update `PROJECT.md`, `HANDOFF.md`, `README.md`.

**Tidak masuk:**
- Login/admin panel dan proteksi endpoint tulis REST (perilaku lama dipertahankan; risiko dicatat).
- Deploy aplikasi ke cloud, upload file, pagination, multi-user/tenant.
- Perubahan UI/CSS/JS.

## Alur utama dan edge case
- GET `/api/profile`, `/api/skills`, `/api/projects`, `/api/projects/{id}` membaca dari DB. Bentuk JSON sama seperti sebelumnya.
- POST `/api/projects`, PUT/DELETE `/api/projects/{id}`, POST `/api/contact` menulis ke DB.
- Project id baru: auto-increment DB (data awal memakai id 1–3; sequence di-set ke 3 setelah seeding).
- Profile adalah baris tunggal (`id = 1`). `pendidikan` (List<String>) disimpan di tabel `profile_pendidikan` lewat `@ElementCollection`.
- `ContactMessage` mendapat `id` auto-increment (sebelumnya tidak punya id). Field validasi `@NotBlank`/`@Email` tidak berubah.
- Edge case:
  - `GET/PUT/DELETE /api/projects/{id}` untuk id tidak ada → 404 seperti sekarang.
  - Input tidak valid → 400 dengan format error yang sama.
  - DB down / cold start gagal → 500 dengan pesan generik, tanpa stack trace ke client.
  - Aplikasi start saat tabel sudah berisi data → seeding dilewati (tidak duplikat, tidak menimpa perubahan user).

## Data, arsitektur, stack
- **Stack:** Spring Boot 4.2.0, Java 21, `spring-boot-starter-data-jpa` (Hibernate + HikariCP), driver `org.postgresql:postgresql`, `flyway-core` + `flyway-database-postgresql`. Test: `com.h2database:h2` (scope test).
- **Provider:** Neon Postgres (region disarankan Singapore), endpoint pooled (`-pooler`) dengan `sslmode=require`.
- **Tabel:** `profile`, `profile_pendidikan`, `skill`, `project`, `contact_message`.
- **Konfigurasi:**
  - `application.properties`: `spring.datasource.url=${DB_URL}`, `username=${DB_USER}`, `password=${DB_PASSWORD}`, `spring.jpa.hibernate.ddl-auto=validate`, `spring.jpa.open-in-view=false`.
  - `src/test/resources/application-test.properties` (profil `test`, aktif otomatis di test): H2 `jdbc:h2:mem:portofolio;MODE=PostgreSQL;DB_CLOSE_DELAY=-1`, Flyway tetap jalan agar schema tetap satu sumber.
- **Struktur kode:**
  - `model/` jadi `@Entity` (field & constructor lama dipertahankan sebisa mungkin).
  - `repository/`: `ProfileRepository`, `SkillRepository`, `ProjectRepository`, `ContactMessageRepository`.
  - `service/PortfolioService` mendelegasikan ke repository; signature method publik dipertahankan agar controller tidak berubah.
  - `config/SeedDataInitializer` (`ApplicationRunner`) mengisi data awal jika `projectRepository.count() == 0`.
- **Test baru:** CRUD project persisten di DB, contact tersimpan, 404 & validasi tetap jalan, seeding tidak duplikat saat konteks/DB sudah terisi.

## Arah desain (desktop dan mobile)
Tidak ada perubahan visual. Verifikasi cepat halaman di 1440px dan 375px hanya untuk memastikan data dari DB tampil sama.

## Security dan biaya
- Kredensial hanya di env var / secret manager lokal; tidak pernah masuk git. `.env.example` hanya berisi nama variabel.
- Koneksi wajib TLS (`sslmode=require`). Password Neon tidak ditulis di dokumen/laporan/PDF.
- Biaya: Neon free tier (cek kuota & kebijakan auto-suspend terbaru saat setup). Tidak ada biaya lain.
- Risiko diterima (di luar scope): endpoint tulis REST masih terbuka tanpa auth dan `POST /api/contact` tanpa rate limit — sama seperti sebelumnya, hanya sekarang berdampak permanen ke DB. Dicatat di HANDOFF sebagai next step.
- Data loss: andalkan retensi/restore Neon free tier; tidak ada backup manual di repo.

## Langkah kerja (slice kecil + cara verifikasi)
1. **Setup Neon + dependency.** Buat project Neon, simpan connection string di env lokal. Tambah dependency di `pom.xml`. Verifikasi: `mvnw dependency:resolve` sukses.
2. **Entity + repository + Flyway `V1__init.sql` + profile test H2.** Verifikasi: `mvnw test` (test lama gagal sampai langkah 3, cek context start dulu).
3. **Refactor `PortfolioService` + `SeedDataInitializer`.** Verifikasi: `mvnw test` 7 test lama lulus tanpa koneksi Neon.
4. **Test persistensi baru.** Verifikasi: `mvnw test` semua lulus.
5. **Live check Neon.** Jalankan `mvnw spring-boot:run` dengan env Neon; HTTPie GET semua endpoint, POST contact, POST/PUT/DELETE project; restart aplikasi lalu cek data masih ada; cek UI 1440px & 375px. Hapus data uji dari DB.
6. **Dokumentasi.** Update README (tabel env + cara run), `PROJECT.md`, `HANDOFF.md`. Verifikasi: `mvnw package` sukses.

## Pertanyaan terbuka (perlu jawaban saat approval)
- Setuju pakai Flyway (satu file SQL) atau lebih simpel `ddl-auto=update`? Rekomendasi: Flyway.
- Sekalian perbaiki CI agar setup Java dan jalankan `mvnw test` (saat ini CI tidak jalan untuk project Maven)? Rekomendasi: ya, kecil saja.
- Nama project/region Neon diserahkan ke user saat setup; kredensial diisi user sendiri di env lokal.
