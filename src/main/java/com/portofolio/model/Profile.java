package com.portofolio.model;

import java.util.ArrayList;
import java.util.List;

public class Profile {

    private String nama;
    private String nim;
    private String programStudi;
    private String foto;
    private String deskripsiSingkat;
    private String email;
    private String githubUrl;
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
        this.pendidikan = pendidikan != null ? pendidikan : new ArrayList<>();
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
        this.pendidikan = pendidikan != null ? pendidikan : new ArrayList<>();
    }
}
