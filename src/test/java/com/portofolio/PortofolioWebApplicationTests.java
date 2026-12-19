package com.portofolio;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.context.ActiveProfiles;
import com.portofolio.config.SeedDataInitializer;
import com.portofolio.repository.ContactMessageRepository;
import com.portofolio.repository.ProfileRepository;
import com.portofolio.repository.ProjectRepository;
import com.portofolio.repository.SkillRepository;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PortofolioWebApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Autowired
    private SeedDataInitializer seedDataInitializer;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Test
    void homePageRendersAllPortfolioSections() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Felich Pehagasa Ginting")))
                .andExpect(content().string(containsString("202515026")))
                .andExpect(content().string(containsString("Pendidikan")))
                .andExpect(content().string(containsString("Keahlian")))
                .andExpect(content().string(containsString("Proyek")))
                .andExpect(content().string(containsString("Kontak")))
                .andExpect(content().string(containsString("/api/contact")));
    }

    @Test
    void getProfileReturnsOk() throws Exception {
        mockMvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nama").value("Felich Pehagasa Ginting"))
                .andExpect(jsonPath("$.nim").value("202515026"))
                .andExpect(jsonPath("$.pendidikan", hasSize(greaterThanOrEqualTo(1))));
    }

    @Test
    void getSkillsReturnsAtLeastFiveItems() throws Exception {
        mockMvc.perform(get("/api/skills"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(5))));
    }

    @Test
    void getProjectsAndProjectById() throws Exception {
        mockMvc.perform(get("/api/projects"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(3))));

        mockMvc.perform(get("/api/projects/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));

        mockMvc.perform(get("/api/projects/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void createUpdateAndDeleteProjectLifecycle() throws Exception {
        String createPayload = """
                {
                  "judul": "Sistem Absensi",
                  "deskripsi": "Absensi berbasis web",
                  "teknologi": "Spring Boot"
                }
                """;

        MvcResult createResult = mockMvc.perform(post("/api/projects")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.judul").value("Sistem Absensi"))
                .andReturn();

        String body = createResult.getResponse().getContentAsString();
        String idStr = body.replaceAll(".*\"id\"\\s*:\\s*(\\d+).*", "$1");

        String updatePayload = """
                {
                  "judul": "Judul Baru",
                  "deskripsi": "Diperbarui",
                  "teknologi": "Java"
                }
                """;

        mockMvc.perform(put("/api/projects/" + idStr)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.judul").value("Judul Baru"));

        mockMvc.perform(delete("/api/projects/" + idStr))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/projects/" + idStr))
                .andExpect(status().isNotFound());
    }

    @Test
    void invalidProjectAndNotFoundUpdateDeleteReturn400And404() throws Exception {
        String invalidPayload = """
                {
                  "judul": "",
                  "deskripsi": "",
                  "teknologi": ""
                }
                """;

        mockMvc.perform(post("/api/projects")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest());

        String validPayload = """
                {
                  "judul": "Judul Baru",
                  "deskripsi": "Diperbarui",
                  "teknologi": "Java"
                }
                """;

        mockMvc.perform(put("/api/projects/999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isNotFound());

        mockMvc.perform(delete("/api/projects/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void contactEndpointValidatesAndAcceptsMessages() throws Exception {
        String validContact = """
                {
                  "nama": "Budi",
                  "email": "budi@example.com",
                  "pesan": "Halo"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validContact))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nama").value("Budi"))
                .andExpect(jsonPath("$.email").value("budi@example.com"));

        String invalidContact = """
                {
                  "nama": "",
                  "email": "salah",
                  "pesan": ""
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidContact))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contactMessageIsPersistedInDatabase() throws Exception {
        String validContact = """
                {
                  "nama": "Siti",
                  "email": "siti.persist@example.com",
                  "pesan": "Pesan uji persistensi"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validContact))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());

        assertThat(contactMessageRepository.findAll())
                .anyMatch(m -> "siti.persist@example.com".equals(m.getEmail())
                        && "Pesan uji persistensi".equals(m.getPesan()));
    }

    @Test
    void seedDataRunsOnlyOnceAndKeepsExistingRows() throws Exception {
        long profileCount = profileRepository.count();
        long skillCount = skillRepository.count();
        long projectCount = projectRepository.count();

        seedDataInitializer.run(null);

        assertThat(profileCount).isEqualTo(1);
        assertThat(skillCount).isEqualTo(6);
        assertThat(projectCount).isGreaterThanOrEqualTo(3);
        assertThat(profileRepository.count()).isEqualTo(profileCount);
        assertThat(skillRepository.count()).isEqualTo(skillCount);
        assertThat(projectRepository.count()).isEqualTo(projectCount);
    }
}
