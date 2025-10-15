package com.klu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.data.jpa.repository.Query;
//import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.klu.model.Jobs;
@Repository
public interface JobsRepository extends JpaRepository<Jobs, Long> {
//	@Query("SELECT COUNT(u) FROM Users u WHERE u.email = :email")
//    public int countJobsById(@Param("id") String email);
	
  
  
  
  

}