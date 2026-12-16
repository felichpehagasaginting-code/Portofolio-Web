# Handoff
Task: Implementasi Web Portofolio Spring Boot + RESTful API (`Portofolio-Web`)
Branch: `master`
Selesai dan sudah diverifikasi:
- **Step 1 (Setup Project):** Project Maven Spring Boot 4.2.0 di root workspace, `server.port=8080` di `src/main/resources/application.properties`, paket `model/`, `service/`, `controller/` siap.
- **Step 2 (Model):** `Profile.java`, `Skill.java`, `Project.java`, `ContactMessage.java` di `src/main/java/com/portofolio/model/` lengkap dengan validasi `@NotBlank` / `@Email`.
- **Step 3 (Service & Aset):** Foto profil di `src/main/resources/static/images/foto.png` dan `PortfolioService.java` berisi data profil, pendidikan, 6 keahlian, 3 proyek awal (`id` 1–3), serta method CRUD & contact.
- **Step 4 (`ApiController`):** `src/main/java/com/portofolio/controller/ApiController.java` lengkap dengan 8 endpoint REST (`/api/profile`, `/api/skills`, `/api/projects`, `/api/projects/{id}` GET/PUT/DELETE, `/api/contact`).
- **Step 5 (`PageController` & View):** `src/main/java/com/portofolio/controller/PageController.java`, `src/main/resources/templates/index.html`, `src/main/resources/static/css/style.css`, dan `src/main/resources/static/js/main.js` (arsitektur one-screen Haldoren "Laptop Dive" dengan palet Deep-Green studio `#0b2f20`–`#cfeee0`, stage `1440×810` + `pose(mode)`, `@property` edge masks, WAAPI entrance/dive/sway, lanyard ID badge, punched paper ticket, live REST inspector `GET /api/projects/{id}`, dan tactile sheets Pendidikan/Keahlian + Kontak `POST /api/contact`).
- **Step 6 (Integration Test, HTTPie, Browser & Laporan PDF):** 7 integration test `MockMvc` di `src/test/java/com/portofolio/PortofolioWebApplicationTests.java` lulus (`BUILD SUCCESS`), uji live HTTPie CLI (`3.2.4`) di port `8080`, verifikasi E2E browser `1440×900` & `375×812` (`errors=[]`), `README.md`, dan laporan PDF `202515026_Felich_Pehagasa_Ginting_PortofolioSpringBoot.pdf` tersedia.
Belum diverifikasi:
- Push akhir ke repositori GitHub.
Langkah berikutnya:
1. Commit dan push seluruh file proyek ke repositori GitHub.
