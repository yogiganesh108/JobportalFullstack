package com.klu.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import com.klu.repository.SkillRepository;
import com.klu.repository.UsersRepository;
import java.util.List;
import java.util.HashSet;

@Component
public class SkillManager {
    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private UsersRepository usersRepository;
    
    // UserSkillRepository is no longer needed since UserSkill entity is removed
    // @Autowired
    // private UserSkillRepository userSkillRepository;

    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    public Skill getSkillById(Long id) {
        return skillRepository.findById(id).orElse(null);
    }

    public List<Skill> saveSkill(List<Skill> skill) {
        return skillRepository.saveAll(skill);
    }

    public void deleteSkill(Long id) {
        skillRepository.deleteById(id);
    }

    public Skill createOrUpdateSkill(Long userId, Skill skill) {
        Users user = usersRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Ensure the skills set is initialized before adding
        if (skill.getUsers() == null) {
            skill.setUsers(new HashSet<>());
        }
        skill.getUsers().add(user);
        return skillRepository.save(skill);
    }

    public List<Skill> getSkillsByUserId(Long userId) {
        // Correctly calls the method from SkillRepository
        return skillRepository.findSkillsByUserId(userId);
    }

    public Users addSkillToUser(Long userId, Long skillId) {
        Users user = usersRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Skill skill = skillRepository.findById(skillId).orElseThrow(() -> new RuntimeException("Skill not found"));
        
        // Ensure the skills set is initialized before adding
        if (user.getSkills() == null) {
            user.setSkills(new HashSet<>());
        }
        user.getSkills().add(skill);
        return usersRepository.save(user);
    }
}