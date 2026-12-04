package com.studynest.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.MCQ;

public interface MCQRepository extends JpaRepository<MCQ, Long> {

    List<MCQ> findByTopicId(Long topicId);

    List<MCQ> findByCourseId(Long courseId);

    List<MCQ> findByCourseIdAndTopicId(
            Long courseId, Long topicId);
}