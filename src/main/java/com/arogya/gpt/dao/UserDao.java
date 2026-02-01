package com.arogya.gpt.dao;

import com.arogya.gpt.model.User;
import java.util.Optional;

public interface UserDao {
    
    User save(User user);
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findById(Long userId);
    
    boolean existsByEmail(String email);
    
    User update(User user);
}