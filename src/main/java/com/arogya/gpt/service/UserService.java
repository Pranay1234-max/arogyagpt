package com.arogya.gpt.service;

import com.arogya.gpt.dto.LoginRequest;
import com.arogya.gpt.dto.LoginResponse;
import com.arogya.gpt.dto.RegisterRequest;
import com.arogya.gpt.dto.RegisterResponse;

import com.arogya.gpt.dto.GenericResponse;
import com.arogya.gpt.dto.ResetPasswordRequest;

public interface UserService {

    RegisterResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    GenericResponse resetPassword(ResetPasswordRequest request);
}