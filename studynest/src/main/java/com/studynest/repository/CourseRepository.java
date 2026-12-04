package com.studynest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

}