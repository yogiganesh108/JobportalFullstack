package com.klu.controller;

import com.klu.model.Experience;
import com.klu.model.ExperienceManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/experience")
public class ExperienceController {
    @Autowired
    private ExperienceManager experienceManager;

    @GetMapping
    public List<Experience> getAllExperiences() {
        return experienceManager.getAllExperiences();
    }

    @GetMapping("/{id}")
    public List<Experience> getExperienceById(@PathVariable Long id) {
        return experienceManager.getExperiencesByUserId(id);
    }

    @PostMapping
    public Experience createExperience(@RequestBody Experience experience) {
        return experienceManager.saveExperience(experience);
    }

    @PutMapping("/{id}")
    public Experience updateExperience(@PathVariable Long id, @RequestBody Experience experience) {
        experience.setId(id);
        return experienceManager.saveExperience(experience);
    }

    @DeleteMapping("/{id}")
    public void deleteExperience(@PathVariable Long id) {
        experienceManager.deleteExperience(id);
    }
}
