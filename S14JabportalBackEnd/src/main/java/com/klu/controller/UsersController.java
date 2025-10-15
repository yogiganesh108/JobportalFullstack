package com.klu.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.klu.model.Skill;
import com.klu.model.SkillManager;
import com.klu.model.Users;
import com.klu.model.UsersManager;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
@RestController
@RequestMapping("/users")
public class UsersController {
    
    @Autowired
    UsersManager UM;
    
    @PostMapping("/insert")
    public String insertUser(@RequestBody Users U) 
    {
        return UM.addUser(U);
    }
    
    @PostMapping("/signin")
    public String signIn(@RequestBody Users U) {
        return UM.login(U.getEmail(), U.getPassword());
    }
    
    @PostMapping("/getfullname")
    public String getFullname(@RequestBody Map<String,String> data) {
        return UM.getFullname(data.get("csrid"));
    }

    @Autowired
    SkillManager skillManager;

    // Corrected path to avoid redundancy. The full path will be /users/{userId}/skills/{skillId}.
    @PostMapping("/{userId}/skills/{skillId}")
    public Users addSkillToUser(@PathVariable Long userId, @PathVariable Long skillId) {
        return skillManager.addSkillToUser(userId, skillId);
    }
    
    @PostMapping("/getUserId")
    public Long getUserId(@RequestBody Map<String, String> data) {
        return UM.getUserId(data.get("csrid"));
    }
    
 // Inside UsersController.java

    @PutMapping("/skills/{userId}")
    public Users updateSkills(@PathVariable Long userId, @RequestBody List<Long> skillIds) {
        // Logic to update user's skills based on the list of skillIds
        // You would typically clear existing skills and add the new ones
        Users user = UM.findById(userId); // Assuming findById exists
        // Clear existing skills
        user.getSkills().clear();
        // Add new skills
        for(Long skillId : skillIds) {
            Skill skill = skillManager.getSkillById(skillId);
            if (skill != null) {
                user.getSkills().add(skill);
            }
        }
        return UM.save(user);
    }
}