# Handoff
Task: Web Portofolio Spring Boot + RESTful API (`Portofolio-Web`) — migrasi ke Neon Postgres
Branch: `feat/neon-postgres` (dari `master`, belum di-commit)
Selesai dan sudah diverifikasi:
- Step 1–6 sebelumnya (model, service, controller, view, 7 test, laporan PDF) tetap utuh.
- **Migrasi DB (spec `docs/spec.md`):**
  - `pom.xml`: tambah `spring-boot-starter-data-jpa`, `spring-boot-starter-flyway`, `flyway-database-postgresql`, `postgresql` (runtime), `h2` (test).
  - `model/*`: entity JPA (`Profile` id=1 + `@ElementCollection profile_pendidikan`, `Skill`/`Project`/`ContactMessage` identity id); bentuk JSON lama dipertahankan (`id` profile di-`@JsonIgnore`, `id` contact ditambah).
  - `repository/*`: 4 repository; `config/SeedDataInitializer`: seed sekali jika tabel kosong; `PortfolioService` delegasi ke repository dengan signature sama.
  - `db/migration/V1__init.sql`: schema 5 tabel; `application.properties`: datasource dari env `DB_URL`/`DB_USER`/`DB_PASSWORD`, `ddl-auto=validate`, `open-in-view=false`; `src/test/resources/application-test.properties`: H2 `MODE=PostgreSQL`.
  - `PortofolioWebApplicationTests`: `@ActiveProfiles("test")` + 2 test baru (contact persisten, seed idempotent). **`mvnw.cmd test`: 9 test lulus, 0 gagal (BUILD SUCCESS).**
- **CI & workflow:** `scripts/check.py --all` (CI) menjalankan `sh ./mvnw -B test` untuk project Maven; `.github/workflows/ci.yml` setup Java 21 temurin + cache maven; `.gitignore` tambah `.env`, `.env.*`, `! .env.example`, `__pycache__/`; `.env.example` dibuat.
- `README.md`, `PROJECT.md` diperbarui (env DB, cara run, catatan test H2).
- `mvnw.cmd package -DskipTests` sukses (exit 0); `python scripts/check.py --all` lokal sukses termasuk `mvnw test` (exit 0). Script Maven cross-platform (`cmd /c mvnw.cmd` di Windows, `sh ./mvnw` di CI Linux).
- **Neon link & live check (spec langkah 5) — SELESAI 2026-12-19:**
  - `neon link` ke project `misty-cloud-65718600` (org `org-icy-grass-72443847`, branch `production`) → `.neon`, `.env.local` (5 var Neon + `DB_URL`/`DB_USER`/`DB_PASSWORD` turunan `DATABASE_URL`); `.neon` & `.env.local` git-ignored. `application.properties` tambah `spring.config.import=optional:file:.env.local[.properties]`.
  - `mvnw.cmd spring-boot:run` → Flyway `Migrating schema "public" to version "1 - init"` + `Successfully applied 1 migration` di Neon; app start sukses.
  - HTTPie live: GET profile/skills(6)/projects(3)/`/` OK; POST contact 201 (id 1); POST project 201 (id 4), PUT 200, **restart aplikasi**, GET `/api/projects/4` masih ada (judul updated), projects=4 skills=6 (seed tidak duplikat), DELETE 204.
  - Cleanup: project uji terhapus; row contact uji dihapus via Neon MCP `run_sql`; sisa data: profile 1, skills 6, projects 3, contacts 0. Server dihentikan.
- **Agent tooling Neon:** `neon mcp --agent opencode -y` menulis MCP `Neon` ke global `~/.config/opencode/opencode.jsonc` (plugin lmstudio & provider tidak berubah) dan mint API key account-wide id 3660058 (revoke: `neon api-keys revoke 3660058`). `neon skills --agent opencode -y` install 7 skill Neon ke `.agents/skills/` + `skills-lock.json`. `neon link` menambah `.neon` ke `.gitignore`.
- `mvnw.cmd test` setelah import `.env.local`: 9 test lulus (H2 tetap dipakai, tidak menyentuh Neon).
Belum diverifikasi:
- `scripts/check.py --all` di CI GitHub asli (belum di-push).
- UI 1440px/375px dicek visual di browser (live HTML `/` sudah dicek memuat nama & proyek; test MockMvc render lulus).
- Commit & push (branch `feat/neon-postgres` + workflow/skill files masih untracked).
Langkah berikutnya:
1. Commit (Conventional Commits) di `feat/neon-postgres`, lalu push/PR. Jangan commit `.env.local`, `.neon`, atau API key MCP.
2. Jalankan ulang `.\mvnw.cmd spring-boot:run` (env terbaca otomatis dari `.env.local`) untuk cek visual 1440px & 375px di browser.
Catatan risiko (di luar scope, dari spec): endpoint tulis REST masih terbuka tanpa auth; `POST /api/contact` tanpa rate limit; kini berdampak permanen ke DB.
