package com.studynest.controller;

import org.springframework.web.bind.annotation.*;
import com.studynest.dto.RegisterRequest;
import com.studynest.dto.LoginRequest;
import com.studynest.dto.LoginResponse;
import com.studynest.dto.ResetPasswordRequest;
import com.studynest.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/register-admin")
    public String registerAdmin(
            @RequestBody RegisterRequest request,
            @RequestHeader("X-Admin-Code") String adminCode) {

        return authService.registerAdmin(request, adminCode);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/reset-password")
    public String resetPassword(
            @RequestBody ResetPasswordRequest request) {

        return authService.resetPassword(request);
    }
}