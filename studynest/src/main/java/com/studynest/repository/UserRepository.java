package com.studynest.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.User;
import com.studynest.enums.Role;

public interface UserRepository
        extends JpaRepository<User, Long> {

    User findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(Role role);
}