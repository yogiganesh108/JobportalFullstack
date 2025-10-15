package com.klu.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import com.klu.repository.EducationRepository;
import com.klu.repository.UsersRepository;
import java.util.List;

@Component
public class EducationManager {
    @Autowired
    private EducationRepository educationRepository;

    @Autowired
    private UsersRepository usersRepository;

    public Education createOrUpdateEducation(Long userId, Education education) {
        Users user = usersRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        education.setUser(user);
        return educationRepository.save(education);
    }

    public List<Education> getEducationsByUserId(Long userId) {
        return educationRepository.findByUser_Id(userId);
    }

    public List<Education> getAllEducations() {
        return educationRepository.findAll();
    }

    public Education getEducationById(Long id) {
        return educationRepository.findById(id).orElse(null);
    }

    public Education saveEducation(Education education) {
        return educationRepository.save(education);
    }

    public void deleteEducation(Long id) {
        educationRepository.deleteById(id);
    }
}