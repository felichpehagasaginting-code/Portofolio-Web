package com.portofolio.model;

public class Skill {

    private Long id;
    private String nama;
    private String tingkat;

    public Skill() {
    }

    public Skill(Long id, String nama, String tingkat) {
        this.id = id;
        this.nama = nama;
        this.tingkat = tingkat;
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

    public String getTingkat() {
        return tingkat;
    }

    public void setTingkat(String tingkat) {
        this.tingkat = tingkat;
    }
}
