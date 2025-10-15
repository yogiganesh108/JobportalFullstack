package com.klu.repository;

import com.klu.model.Profiles;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProfilesRepository extends JpaRepository<Profiles, Long> {
    Optional<Profiles> findByUser_Id(Long userId);
    List<Profiles> findAllByUser_Id(Long userId);
}