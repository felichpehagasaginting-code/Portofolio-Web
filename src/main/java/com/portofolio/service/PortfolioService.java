package com.portofolio.service;

import com.portofolio.model.ContactMessage;
import com.portofolio.model.Profile;
import com.portofolio.model.Project;
import com.portofolio.model.Skill;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class PortfolioService {

    private final Profile profile;
    private final List<Skill> skills = new ArrayList<>();
    private final List<Project> projects = new ArrayList<>();
    private final List<ContactMessage> contactMessages = new ArrayList<>();
    private final AtomicLong projectIdGenerator = new AtomicLong(3);

    public PortfolioService() {
        this.profile = new Profile(
                "Felich Pehagasa Ginting",
                "202515026",
                "D4 Teknologi Rekayasa Perangkat Lunak",
                "/images/foto.png",
                "Mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Politeknik Kelapa Sawit Citra Widya Edukasi (Beasiswa Penuh SDM Sawit BPDPKS). Aktif sebagai Anggota Komisi I DPM Politeknik CWE, Founder studio teknologi 4tune.labs, serta pengembang solusi digital dan Edge AI terapan.",
                "felich@mhs.cwe.ac.id",
                "https://github.com/felichpehagasaginting-code",
                List.of(
                        "Politeknik Kelapa Sawit Citra Widya Edukasi (2025 - Sekarang) — D4 Teknologi Rekayasa Perangkat Lunak (Beasiswa Penuh SDM Sawit BPDPKS)",
                        "SMA Negeri 13 Medan (2022 - 2025) — Peminatan MIPA"
                )
        );

        skills.add(new Skill(1L, "Java & Spring Boot", "Menengah"));
        skills.add(new Skill(2L, "Python & Edge AI (PyTorch, YOLOv8)", "Mahir"));
        skills.add(new Skill(3L, "TypeScript, React & Next.js", "Mahir"));
        skills.add(new Skill(4L, "Backend & Database (Node.js, Laravel, SQL)", "Menengah"));
        skills.add(new Skill(5L, "Docker, Linux & Git/GitHub", "Menengah"));
        skills.add(new Skill(6L, "Google Gemini API & AI Agent", "Mahir"));

        projects.add(new Project(
                1L,
                "SmartPemira-PoltekCWE",
                "Arsitektur dan pengembangan sistem e-voting Pemilihan Umum Raya kampus untuk mendukung transparansi, keamanan suara, dan akuntabilitas demokrasi mahasiswa.",
                "Web Full-Stack, Database, Security"
        ));
        projects.add(new Project(
                2L,
                "NETTAS Collaborative Portal",
                "Portal web kolaboratif real-time untuk acara IT Festival NETTAS 2026 yang melayani ratusan peserta aktif saat seremoni pembukaan.",
                "Next.js, Firebase, Real-Time Web"
        ));
        projects.add(new Project(
                3L,
                "Edge-Vision YOLOv8 Maturity Grading",
                "Sistem riset teknologi terapan berbasis computer vision untuk klasifikasi tingkat kematangan buah kelapa sawit pada perangkat Edge AI.",
                "Python, YOLOv8, PyTorch, MAX78000FTHR"
        ));
    }

    public Profile getProfile() {
        return profile;
    }

    public List<Skill> getSkills() {
        return List.copyOf(skills);
    }

    public List<Project> getAllProjects() {
        return List.copyOf(projects);
    }

    public Optional<Project> getProjectById(Long id) {
        return projects.stream()
                .filter(project -> project.getId().equals(id))
                .findFirst();
    }

    public Project addProject(Project newProject) {
        long nextId = projectIdGenerator.incrementAndGet();
        Project created = new Project(
                nextId,
                newProject.getJudul(),
                newProject.getDeskripsi(),
                newProject.getTeknologi()
        );
        projects.add(created);
        return created;
    }

    public Optional<Project> updateProject(Long id, Project updatedProject) {
        Optional<Project> existingOpt = getProjectById(id);
        if (existingOpt.isEmpty()) {
            return Optional.empty();
        }
        Project existing = existingOpt.get();
        existing.setJudul(updatedProject.getJudul());
        existing.setDeskripsi(updatedProject.getDeskripsi());
        existing.setTeknologi(updatedProject.getTeknologi());
        return Optional.of(existing);
    }

    public boolean deleteProject(Long id) {
        return projects.removeIf(project -> project.getId().equals(id));
    }

    public ContactMessage saveContactMessage(ContactMessage message) {
        ContactMessage saved = new ContactMessage(
                message.getNama(),
                message.getEmail(),
                message.getPesan()
        );
        contactMessages.add(saved);
        return saved;
    }

    public List<ContactMessage> getContactMessages() {
        return List.copyOf(contactMessages);
    }
}
