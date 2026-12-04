package com.studynest.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.studynest.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Get all registered users
    @GetMapping
    public List<Map<String, Object>> getAllUsers() {

        return userService.getAllUsers()
                .stream()
                .map(user -> Map.<String, Object>of(
                        "id", user.getId(),
                        "name", user.getName(),
                        "email", user.getEmail(),
                        "phone", user.getPhone() == null
                                ? "" : user.getPhone()
                ))
                .toList();
    }

    // Delete user
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {

        userService.deleteUser(id);

        return "User deleted successfully";
    }
}