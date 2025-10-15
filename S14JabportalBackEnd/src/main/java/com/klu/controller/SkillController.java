package com.klu.controller;

import com.klu.model.Skill;
import com.klu.model.SkillManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/skills")
public class SkillController {
    @Autowired
    private SkillManager skillManager;

    @GetMapping
    public List<Skill> getAllSkills() {
        return skillManager.getAllSkills();
    }

    // New endpoint to get skills by user ID
    @GetMapping("/user/{userId}")
    public List<Skill> getSkillsByUserId(@PathVariable Long userId) {
        return skillManager.getSkillsByUserId(userId);
    }
    
    @GetMapping("/{id}")
    public Skill getSkillById(@PathVariable Long id) {
        return skillManager.getSkillById(id);
    }
    
    @PostMapping
    public List<Skill> createSkill(@RequestBody List<Skill> skill) {
        return skillManager.saveSkill(skill);
    }

    @PutMapping("/users/{id}")
    public List<Skill> updateSkills(@RequestBody List<Skill> skills) {
        return skillManager.saveSkill(skills);
    }

    @DeleteMapping("/{id}")
    public void deleteSkill(@PathVariable Long id) {
        skillManager.deleteSkill(id);
    }
}