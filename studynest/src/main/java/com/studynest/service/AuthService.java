package com.studynest.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.beans.factory.annotation.Value;

import com.studynest.entity.User;
import com.studynest.entity.Student;

import com.studynest.repository.UserRepository;
import com.studynest.repository.StudentRepository;

import com.studynest.dto.RegisterRequest;
import com.studynest.dto.LoginRequest;
import com.studynest.dto.LoginResponse;
import com.studynest.dto.ResetPasswordRequest;

import com.studynest.enums.Role;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final StudentRepository studentRepository;

    private final BCryptPasswordEncoder passwordEncoder;

    @Value("${app.admin.registration-code}")
    private String adminRegistrationCode;

    @Value("${app.demo.password-reset-enabled:false}")
    private boolean demoPasswordResetEnabled;

    public AuthService(
            UserRepository userRepository,
            StudentRepository studentRepository) {

        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // PASSWORD VALIDATION

    private boolean isValidPassword(String password) {

        return password != null
                && password.length() >= 8
                && password.matches("(?s).*[A-Z].*")
                && password.matches("(?s).*[0-9].*")
                && password.matches("(?s).*[^A-Za-z0-9\\s].*")
                && password.getBytes(
                    java.nio.charset.StandardCharsets.UTF_8
                ).length <= 72;
    }

    // STUDENT REGISTRATION

    @Transactional
    public String register(RegisterRequest request) {

        // CHECK NAME

        if (request.getName() == null
                || request.getName().isBlank()) {

            return "Name is required";
        }

        // CHECK EMAIL

        if (request.getEmail() == null
                || request.getEmail().isBlank()) {

            return "Email is required";
        }

        // DUPLICATE EMAIL VALIDATION

        if (userRepository.existsByEmail(request.getEmail())) {

            return "Email already registered";
        }

        // CHECK PASSWORD

        if (!isValidPassword(request.getPassword())) {

            return "Password must contain minimum 8 characters, "
                    + "1 uppercase letter, 1 number and "
                    + "1 special symbol, maximum 72 bytes";
        }

        // CHECK MOBILE NUMBER

        if (request.getPhone() == null
                || request.getPhone().isBlank()) {

            return "Mobile number is required";
        }

        // CHECK EDUCATION

        if (request.getEducation() == null
                || request.getEducation().isBlank()) {

            return "Education is required";
        }

        // CHECK GENDER

        if (request.getGender() == null
                || request.getGender().isBlank()) {

            return "Gender is required";
        }

        // SAVE USER

        User user = new User();

        user.setName(request.getName());

        user.setEmail(request.getEmail());

        user.setPhone(request.getPhone());

        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );

        user.setRole(Role.USER);

        User savedUser = userRepository.save(user);

        // SAVE STUDENT

        Student student = new Student();

        student.setUser(savedUser);

        student.setEducation(request.getEducation());

        student.setGender(request.getGender());

        studentRepository.save(student);

        return "Registration successful";
    }

    // ADMIN REGISTRATION

    @Transactional
    public String registerAdmin(
            RegisterRequest request,
            String adminCode) {

        // CHECK ADMIN CODE

        if (adminRegistrationCode.isBlank()
                || !adminRegistrationCode.equals(adminCode)) {

            return "Invalid Admin Registration Code";
        }

        // CHECK NAME

        if (request.getName() == null
                || request.getName().isBlank()) {

            return "Name is required";
        }

        // CHECK EMAIL

        if (request.getEmail() == null
                || request.getEmail().isBlank()) {

            return "Email is required";
        }

        // DUPLICATE EMAIL VALIDATION

        if (userRepository.existsByEmail(request.getEmail())) {

            return "Email already registered";
        }

        // CHECK PASSWORD

        if (!isValidPassword(request.getPassword())) {

            return "Password must contain minimum 8 characters, "
                    + "1 uppercase letter, 1 number and "
                    + "1 special symbol, maximum 72 bytes";
        }

        // CHECK MOBILE NUMBER

        if (request.getPhone() == null
                || request.getPhone().isBlank()) {

            return "Mobile number is required";
        }

        // SAVE ADMIN

        User admin = new User();

        admin.setName(request.getName());

        admin.setEmail(request.getEmail());

        admin.setPhone(request.getPhone());

        admin.setPassword(
            passwordEncoder.encode(request.getPassword())
        );

        admin.setRole(Role.ADMIN);

        userRepository.save(admin);

        return "Admin Registration Successful";
    }

    // STUDENT AND ADMIN LOGIN

    public LoginResponse login(LoginRequest request) {

        if (request.getEmail() == null
                || request.getPassword() == null) {

            return null;
        }

        User user = userRepository.findByEmail(
            request.getEmail()
        );

        if (user == null
                || user.getPassword() == null
                || user.getRole() == null) {

            return null;
        }

        // CHECK PASSWORD

        boolean passwordMatch = passwordEncoder.matches(
            request.getPassword(),
            user.getPassword()
        );

        if (!passwordMatch) {

            return null;
        }

        // LOGIN RESPONSE

        return new LoginResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getRole().name(),
            null
        );
    }

    // FORGOT PASSWORD - LOCAL DEMO

    @Transactional
    public String resetPassword(
            ResetPasswordRequest request) {

        if (!demoPasswordResetEnabled) {

            return "Password reset is disabled";
        }

        // CHECK EMAIL

        if (request.getEmail() == null
                || request.getEmail().isBlank()) {

            return "Email is required";
        }

        // FIND USER

        User user = userRepository.findByEmail(
            request.getEmail().trim()
        );

        if (user == null) {

            return "Email not registered";
        }

        // ONLY STUDENT RESET

        if (user.getRole() != Role.USER) {

            return "Admin password reset is not allowed";
        }

        // NEW PASSWORD VALIDATION

        if (!isValidPassword(request.getNewPassword())) {

            return "Password must contain minimum 8 characters, "
                    + "1 uppercase letter, 1 number and "
                    + "1 special symbol, maximum 72 bytes";
        }

        // CONFIRM PASSWORD

        if (!request.getNewPassword().equals(
                request.getConfirmPassword())) {

            return "Passwords do not match";
        }

        // UPDATE PASSWORD

        user.setPassword(
            passwordEncoder.encode(
                request.getNewPassword()
            )
        );

        // SAVE NEW PASSWORD IN MYSQL

        userRepository.save(user);

        return "Password reset successful";
    }
}