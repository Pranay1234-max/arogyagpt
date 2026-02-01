package com.arogya.gpt.service.impl;

import com.arogya.gpt.dao.UserDao;
import com.arogya.gpt.dto.LoginRequest;
import com.arogya.gpt.dto.LoginResponse;
import com.arogya.gpt.dto.RegisterRequest;
import com.arogya.gpt.dto.RegisterResponse;
import com.arogya.gpt.model.User;
import com.arogya.gpt.security.JwtUtil;
import com.arogya.gpt.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.arogya.gpt.dto.GenericResponse;
import com.arogya.gpt.dto.ResetPasswordRequest;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserDao userDao;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public RegisterResponse register(RegisterRequest request) {
        // Check if user already exists
        if (userDao.existsByEmail(request.getEmail())) {
            return new RegisterResponse(false, "Email already registered", null);
        }

        // Create new user
        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());

        // Save user
        User savedUser = userDao.save(user);

        return new RegisterResponse(true, "Registration successful", savedUser.getUserId());
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        // Find user by email
        User user = userDao.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        // Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getUserId());

        return new LoginResponse(true, "Login successful", token, user.getFullName(), user.getEmail());
    }

    @Override
    public GenericResponse resetPassword(ResetPasswordRequest request) {
        Optional<User> userOpt = userDao.findByEmail(request.getEmail());
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setPassword(passwordEncoder.encode(request.getNewPassword()));
            userDao.update(user);
            return new GenericResponse(true, "Password reset successfully");
        }
        return new GenericResponse(false, "User not found with this email");
    }
}