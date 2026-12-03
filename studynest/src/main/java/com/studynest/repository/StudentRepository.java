package com.studynest.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.Student;

public interface StudentRepository
        extends JpaRepository<Student, Long> {

    Optional<Student> findByUserId(Long userId);

    boolean existsByUserId(Long userId);

    void deleteByUserId(Long userId);
}