package com.portofolio.config;

import com.portofolio.model.Profile;
import com.portofolio.model.Project;
import com.portofolio.model.Skill;
import com.portofolio.repository.ProfileRepository;
import com.portofolio.repository.ProjectRepository;
import com.portofolio.repository.SkillRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class SeedDataInitializer implements ApplicationRunner {

    private final ProfileRepository profileRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;

    public SeedDataInitializer(
            ProfileRepository profileRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository) {
        this.profileRepository = profileRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (profileRepository.count() == 0) {
            profileRepository.save(new Profile(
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
            ));
        }

        if (skillRepository.count() == 0) {
            skillRepository.saveAll(List.of(
                    new Skill(null, "Java & Spring Boot", "Menengah"),
                    new Skill(null, "Python & Edge AI (PyTorch, YOLOv8)", "Mahir"),
                    new Skill(null, "TypeScript, React & Next.js", "Mahir"),
                    new Skill(null, "Backend & Database (Node.js, Laravel, SQL)", "Menengah"),
                    new Skill(null, "Docker, Linux & Git/GitHub", "Menengah"),
                    new Skill(null, "Google Gemini API & AI Agent", "Mahir")
            ));
        }

        if (projectRepository.count() == 0) {
            projectRepository.saveAll(List.of(
                    new Project(
                            null,
                            "SmartPemira-PoltekCWE",
                            "Arsitektur dan pengembangan sistem e-voting Pemilihan Umum Raya kampus untuk mendukung transparansi, keamanan suara, dan akuntabilitas demokrasi mahasiswa.",
                            "Web Full-Stack, Database, Security"
                    ),
                    new Project(
                            null,
                            "NETTAS Collaborative Portal",
                            "Portal web kolaboratif real-time untuk acara IT Festival NETTAS 2026 yang melayani ratusan peserta aktif saat seremoni pembukaan.",
                            "Next.js, Firebase, Real-Time Web"
                    ),
                    new Project(
                            null,
                            "Edge-Vision YOLOv8 Maturity Grading",
                            "Sistem riset teknologi terapan berbasis computer vision untuk klasifikasi tingkat kematangan buah kelapa sawit pada perangkat Edge AI.",
                            "Python, YOLOv8, PyTorch, MAX78000FTHR"
                    )
            ));
        }
    }
}
