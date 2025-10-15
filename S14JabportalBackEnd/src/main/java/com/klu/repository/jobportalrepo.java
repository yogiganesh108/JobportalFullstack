package com.klu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.data.repository.query.Param;

import com.klu.model.Users;

@Repository
public interface jobportalrepo extends JpaRepository<Users, Long> {

    @Query("SELECT COUNT(u) FROM Users u WHERE u.email = :email")
    public int validateEmail(@Param("email") String email);

    @Query("SELECT COUNT(u) FROM Users u WHERE u.email = :email AND u.password = :password")
    public int validateCredentials(@Param("email") String email, @Param("password") String password);
    
    Users findByEmail(String email);
}