package com.klu.controller;

import com.klu.model.Profiles;
import com.klu.model.ProfilesManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
//import java.util.List;

@RestController
@RequestMapping("/profiles")
public class ProfileController {
    @Autowired
    private ProfilesManager profilesManager;

//    @GetMapping
//    public List<Profiles> getAllProfiles() {
//        return profilesManager.getAllProfiles();
//    }

    @GetMapping("/{id}")
    public Profiles getProfileById(@PathVariable Long id) {
        return profilesManager.getProfileByUserId(id);
    }

    @PostMapping
    public Profiles createProfile(@RequestBody Profiles profile) {
        return profilesManager.saveProfile(profile);
    }

    @PutMapping("/{id}")
    public Profiles updateProfile(@PathVariable Long id, @RequestBody Profiles profile) {
        profile.setId(id);
        return profilesManager.saveProfile(profile);
    }

    @DeleteMapping("/{id}")
    public void deleteProfile(@PathVariable Long id) {
        profilesManager.deleteProfile(id);
    }
}
