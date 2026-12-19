# Project context (isi per project; AI wajib baca)
Tujuan: Aplikasi web portofolio pribadi berbasis Spring Boot MVC + RESTful API (tugas kuliah Pemrograman Terapan: Portofolio SpringBoot dan pengujian HTTPie).
Stack dan versi: Java 21 (compile target di `pom.xml`, dijalankan dengan JDK 25 `C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot`), Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `spring-boot-starter-thymeleaf`, `spring-boot-starter-validation`, `spring-boot-starter-data-jpa`, `spring-boot-starter-flyway`), PostgreSQL cloud Neon + driver `org.postgresql:postgresql`, Flyway 12.11.0, H2 test, Maven Wrapper (`./mvnw.cmd`).
Command:
- install/resolve: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd dependency:resolve`
- dev: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd spring-boot:run`
- test: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd test`
- build: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd package`
Struktur folder penting:
- `src/main/java/com/portofolio/PortofolioWebApplication.java`: Entry point `@SpringBootApplication`
- `src/main/java/com/portofolio/model/`: Entity JPA (`Profile`, `Skill`, `Project`, `ContactMessage`)
- `src/main/java/com/portofolio/repository/`: Spring Data JPA repository per entity
- `src/main/java/com/portofolio/config/SeedDataInitializer.java`: Seed data awal sekali saat tabel kosong
- `src/main/java/com/portofolio/service/`: Business logic (`PortfolioService`, delegasi ke repository)
- `src/main/java/com/portofolio/controller/`: REST API & MVC controllers (`ApiController`, `PageController`)
- `src/main/resources/db/migration/V1__init.sql`: Schema Flyway
- `src/main/resources/application.properties`: Konfigurasi aplikasi (`server.port=8080`, datasource dari env `DB_URL`/`DB_USER`/`DB_PASSWORD`)
- `src/test/resources/application-test.properties`: H2 in-memory mode PostgreSQL untuk test
- `src/main/resources/static/images/foto.png`: Foto profil portofolio
- `src/main/resources/templates/`: Template HTML Thymeleaf
- `docs/spec.md`: Spec migrasi database (disetujui 2026-12-19)
Keputusan penting (dan alasannya):
- Data disimpan di PostgreSQL cloud Neon project `Portfolio-Web` (`misty-cloud-65718600`, org `org-icy-grass-72443847`, branch `production`, region Singapore, endpoint pooled) via Spring Data JPA; schema dikelola Flyway; seeding idempotent di `SeedDataInitializer`. Kredensial hanya di `.env.local` (git-ignored, hasil `neon env pull`) + `DB_URL`/`DB_USER`/`DB_PASSWORD` turunan dari `DATABASE_URL`; `application.properties` mengimpor `.env.local`.
- Neon CLI v9.22.1 terpasang global, login OAuth profil DEFAULT. MCP Neon terpasang global di `C:\Users\felich\.config\opencode\opencode.jsonc` (API key account-wide, id 3660058). Neon skills (`neon`, `neon-postgres`, `neon-auth`, `neon-object-storage`, `neon-functions`, `neon-ai-gateway`, `neon-realtime`) terpasang project-level di `.agents/skills/` + `skills-lock.json`.
- Spring Boot 4.2 modular: autoconfig Flyway butuh `spring-boot-starter-flyway` (bukan hanya `flyway-core`).
- CI (`.github/workflows/ci.yml`) setup Java 21 dan `scripts/check.py --all` menjalankan `./mvnw -B test` dengan H2.
- `JAVA_HOME` default sistem mengarah ke Java 8 (`F:\RedHat\OpenJDK`), sehingga command Maven di PowerShell wajib set `$env:JAVA_HOME` ke JDK 25 terlebih dahulu.
Jangan disentuh:
- Folder `demo/` di root workspace (sisa project lama milik user; jangan dihapus tanpa izin).
