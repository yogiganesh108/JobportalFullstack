package com.klu.controller;

import com.klu.model.Education;
import com.klu.model.EducationManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/education")
public class EducationController {
    @Autowired
    private EducationManager educationManager;

    @GetMapping
    public List<Education> getAllEducations() {
        return educationManager.getAllEducations();
    }

    @GetMapping("/{id}")
    public List<Education> getEducationById(@PathVariable Long id) {
        return educationManager.getEducationsByUserId(id);
    }

    @PostMapping
    public Education createEducation(@RequestBody Education education) {
        return educationManager.saveEducation(education);
    }

    @PutMapping("/{id}")
    public Education updateEducation(@PathVariable Long id, @RequestBody Education education) {
        education.setId(id);
        return educationManager.saveEducation(education);
    }

    @DeleteMapping("/{id}")
    public void deleteEducation(@PathVariable Long id) {
        educationManager.deleteEducation(id);
    }
}
