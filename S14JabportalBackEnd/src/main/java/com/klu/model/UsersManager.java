package com.klu.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klu.repository.UsersRepository;
import com.klu.repository.jobportalrepo;

@Service
public class UsersManager {

    @Autowired
    private jobportalrepo jobPortalRepo;
    
    @Autowired
    private UsersRepository usersRepository;
    
    @Autowired
    JWTManager JM;
    

    public String addUser(Users user) {
        jobPortalRepo.save(user);
        return "User Added Successfully";
    }
    public String login(String email, String password)
    {
    	if(jobPortalRepo.validateCredentials(email, password)>0) {
    		String token = JM.generateToken(email);
    		return "200::" + token;
    	}
    	else {
    		return "401::Invalid Credentials";
    	}
    }
//    public String getFullname(String token) {
//    	String email=JM.validateToken(token);
//    	if(email.compareTo("401")==0) {
//    		return "401::Token Expired";
//    	
//    	}
//    	Users U=jobPortalRepo.findById(email).get();
//    	return U.getFullname();
//    	}
    public String getFullname(String token) {
        String email = JM.validateToken(token);
        if (email.compareTo("401") == 0) {
            return "401::Token Expired";
        }
        Users U = jobPortalRepo.findByEmail(email);
        return U.getFullname();
    }
   public Long getUserId(String csrid) {
	   String email = JM.validateToken(csrid);
		Users user = jobPortalRepo.findByEmail(email);
		if (user != null) {
			return user.getId();
		} else {
			return null; // or throw an exception if preferred
		}
	}
   public Users findById(Long id) {
       return usersRepository.findById(id).orElse(null);
   }
   public Users save(Users user) {
       return usersRepository.save(user);
   }
}