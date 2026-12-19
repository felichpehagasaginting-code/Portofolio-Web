package com.portofolio.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "project")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Judul proyek tidak boleh kosong")
    private String judul;

    @NotBlank(message = "Deskripsi proyek tidak boleh kosong")
    @Column(length = 2000)
    private String deskripsi;

    @NotBlank(message = "Teknologi proyek tidak boleh kosong")
    private String teknologi;

    public Project() {
    }

    public Project(Long id, String judul, String deskripsi, String teknologi) {
        this.id = id;
        this.judul = judul;
        this.deskripsi = deskripsi;
        this.teknologi = teknologi;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getJudul() {
        return judul;
    }

    public void setJudul(String judul) {
        this.judul = judul;
    }

    public String getDeskripsi() {
        return deskripsi;
    }

    public void setDeskripsi(String deskripsi) {
        this.deskripsi = deskripsi;
    }

    public String getTeknologi() {
        return teknologi;
    }

    public void setTeknologi(String teknologi) {
        this.teknologi = teknologi;
    }
}
