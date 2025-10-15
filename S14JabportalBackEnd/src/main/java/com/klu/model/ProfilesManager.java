package com.klu.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import com.klu.repository.ProfilesRepository;
import com.klu.repository.UsersRepository;
import java.util.List;

@Component
public class ProfilesManager {
    @Autowired
    private ProfilesRepository profilesRepository;

    @Autowired
    private UsersRepository usersRepository;

    public List<Profiles> getAllProfiles() {
        return profilesRepository.findAll();
    }

    public Profiles getProfileById(Long id) {
        return profilesRepository.findById(id).orElse(null);
    }

    public Profiles saveProfile(Profiles profile) {
        return profilesRepository.save(profile);
    }

    public void deleteProfile(Long id) {
        profilesRepository.deleteById(id);
    }

    public Profiles createOrUpdateProfile(Long userId, Profiles profile) {
        Users user = usersRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        profile.setUser(user);
        return profilesRepository.save(profile);
    }

    public Profiles getProfileByUserId(Long userId) {
        return profilesRepository.findByUser_Id(userId)
            .orElseThrow(() -> new RuntimeException("Profile not found"));
    }
}