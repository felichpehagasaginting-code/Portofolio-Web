package com.portofolio.service;

import com.portofolio.model.ContactMessage;
import com.portofolio.model.Profile;
import com.portofolio.model.Project;
import com.portofolio.model.Skill;
import com.portofolio.repository.ContactMessageRepository;
import com.portofolio.repository.ProfileRepository;
import com.portofolio.repository.ProjectRepository;
import com.portofolio.repository.SkillRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class PortfolioService {

    private final ProfileRepository profileRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final ContactMessageRepository contactMessageRepository;

    public PortfolioService(
            ProfileRepository profileRepository,
            SkillRepository skillRepository,
            ProjectRepository projectRepository,
            ContactMessageRepository contactMessageRepository) {
        this.profileRepository = profileRepository;
        this.skillRepository = skillRepository;
        this.projectRepository = projectRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    @Transactional(readOnly = true)
    public Profile getProfile() {
        return profileRepository.findById(Profile.SINGLETON_ID)
                .orElseThrow(() -> new IllegalStateException("Data profil belum di-seed"));
    }

    @Transactional(readOnly = true)
    public List<Skill> getSkills() {
        return skillRepository.findAll(Sort.by("id"));
    }

    @Transactional(readOnly = true)
    public List<Project> getAllProjects() {
        return projectRepository.findAll(Sort.by("id"));
    }

    @Transactional(readOnly = true)
    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    public Project addProject(Project newProject) {
        Project created = new Project(
                null,
                newProject.getJudul(),
                newProject.getDeskripsi(),
                newProject.getTeknologi()
        );
        return projectRepository.save(created);
    }

    @Transactional
    public Optional<Project> updateProject(Long id, Project updatedProject) {
        return projectRepository.findById(id).map(existing -> {
            existing.setJudul(updatedProject.getJudul());
            existing.setDeskripsi(updatedProject.getDeskripsi());
            existing.setTeknologi(updatedProject.getTeknologi());
            return projectRepository.save(existing);
        });
    }

    @Transactional
    public boolean deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            return false;
        }
        projectRepository.deleteById(id);
        return true;
    }

    public ContactMessage saveContactMessage(ContactMessage message) {
        ContactMessage saved = new ContactMessage(
                message.getNama(),
                message.getEmail(),
                message.getPesan()
        );
        return contactMessageRepository.save(saved);
    }

    @Transactional(readOnly = true)
    public List<ContactMessage> getContactMessages() {
        return contactMessageRepository.findAll(Sort.by("id"));
    }
}
