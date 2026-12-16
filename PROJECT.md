# Project context (isi per project; AI wajib baca)
Tujuan: Aplikasi web portofolio pribadi berbasis Spring Boot MVC + RESTful API (tugas kuliah Pemrograman Terapan: Portofolio SpringBoot dan pengujian HTTPie).
Stack dan versi: Java 21 (compile target di `pom.xml`, dijalankan dengan JDK 25 `C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot`), Spring Boot 4.2.0 (`spring-boot-starter-webmvc`, `spring-boot-starter-thymeleaf`, `spring-boot-starter-validation`), Maven Wrapper (`./mvnw.cmd`).
Command:
- install/resolve: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd dependency:resolve`
- dev: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd spring-boot:run`
- test: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd test`
- build: `$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-25.0.5.10002-hotspot"; .\mvnw.cmd package`
Struktur folder penting:
- `src/main/java/com/portofolio/PortofolioWebApplication.java`: Entry point `@SpringBootApplication`
- `src/main/java/com/portofolio/model/`: Model data (`Profile`, `Skill`, `Project`, `ContactMessage`)
- `src/main/java/com/portofolio/service/`: Business logic & in-memory data (`PortfolioService`)
- `src/main/java/com/portofolio/controller/`: REST API & MVC controllers (target: `ApiController`, `PageController`)
- `src/main/resources/application.properties`: Konfigurasi aplikasi (`server.port=8080`)
- `src/main/resources/static/images/foto.png`: Foto profil portofolio
- `src/main/resources/templates/`: Template HTML Thymeleaf
Keputusan penting (dan alasannya):
- Data disimpan in-memory di `PortfolioService` (tanpa database) sesuai scope tugas.
- `JAVA_HOME` default sistem mengarah ke Java 8 (`F:\RedHat\OpenJDK`), sehingga command Maven di PowerShell wajib set `$env:JAVA_HOME` ke JDK 25 terlebih dahulu.
Jangan disentuh:
- Folder `demo/` di root workspace (sisa project lama milik user; jangan dihapus tanpa izin).
