package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.studynest.entity.User;
import com.studynest.enums.Role;
import com.studynest.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get all registered students
    public List<User> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.USER)
                .toList();
    }

    // Delete student
    public void deleteUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (user.getRole() == Role.ADMIN) {
            throw new RuntimeException("Cannot delete admin");
        }

        userRepository.delete(user);
    }
}