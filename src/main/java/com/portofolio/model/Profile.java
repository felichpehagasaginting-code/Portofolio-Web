package com.portofolio.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "profile")
public class Profile {

    public static final long SINGLETON_ID = 1L;

    @Id
    @JsonIgnore
    private Long id = SINGLETON_ID;

    private String nama;
    private String nim;
    private String programStudi;
    private String foto;

    @Column(length = 2000)
    private String deskripsiSingkat;

    private String email;
    private String githubUrl;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "profile_pendidikan", joinColumns = @JoinColumn(name = "profile_id"))
    @OrderColumn(name = "urutan")
    @Column(name = "teks", nullable = false, length = 500)
    private List<String> pendidikan = new ArrayList<>();

    public Profile() {
    }

    public Profile(
            String nama,
            String nim,
            String programStudi,
            String foto,
            String deskripsiSingkat,
            String email,
            String githubUrl,
            List<String> pendidikan) {
        this.nama = nama;
        this.nim = nim;
        this.programStudi = programStudi;
        this.foto = foto;
        this.deskripsiSingkat = deskripsiSingkat;
        this.email = email;
        this.githubUrl = githubUrl;
        this.pendidikan = pendidikan != null ? new ArrayList<>(pendidikan) : new ArrayList<>();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public String getNim() {
        return nim;
    }

    public void setNim(String nim) {
        this.nim = nim;
    }

    public String getProgramStudi() {
        return programStudi;
    }

    public void setProgramStudi(String programStudi) {
        this.programStudi = programStudi;
    }

    public String getFoto() {
        return foto;
    }

    public void setFoto(String foto) {
        this.foto = foto;
    }

    public String getDeskripsiSingkat() {
        return deskripsiSingkat;
    }

    public void setDeskripsiSingkat(String deskripsiSingkat) {
        this.deskripsiSingkat = deskripsiSingkat;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public List<String> getPendidikan() {
        return pendidikan;
    }

    public void setPendidikan(List<String> pendidikan) {
        this.pendidikan = pendidikan != null ? new ArrayList<>(pendidikan) : new ArrayList<>();
    }
}
