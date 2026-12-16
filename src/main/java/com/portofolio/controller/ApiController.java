package com.portofolio.controller;

import com.portofolio.model.ContactMessage;
import com.portofolio.model.Profile;
import com.portofolio.model.Project;
import com.portofolio.model.Skill;
import com.portofolio.service.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final PortfolioService service;

    public ApiController(PortfolioService service) {
        this.service = service;
    }

    @GetMapping("/profile")
    public ResponseEntity<Profile> profile() {
        return ResponseEntity.ok(service.getProfile());
    }

    @GetMapping("/skills")
    public ResponseEntity<List<Skill>> skills() {
        return ResponseEntity.ok(service.getSkills());
    }

    @GetMapping("/projects")
    public ResponseEntity<List<Project>> projects() {
        return ResponseEntity.ok(service.getAllProjects());
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<Project> projectById(@PathVariable Long id) {
        return service.getProjectById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/projects")
    public ResponseEntity<Project> createProject(@Valid @RequestBody Project project) {
        Project created = service.addProject(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<Project> updateProject(
            @PathVariable Long id,
            @Valid @RequestBody Project project) {
        return service.updateProject(id, project)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        if (!service.deleteProject(id)) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactMessage> sendContact(@Valid @RequestBody ContactMessage message) {
        ContactMessage saved = service.saveContactMessage(message);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
