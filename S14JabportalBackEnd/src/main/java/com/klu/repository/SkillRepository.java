package com.klu.repository;

import com.klu.model.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Long> {
    // Corrected query to join the 'users' collection in the Skill entity
    @Query("SELECT s FROM Skill s JOIN s.users u WHERE u.id = :userId")
    List<Skill> findSkillsByUserId(@Param("userId") Long userId);
}