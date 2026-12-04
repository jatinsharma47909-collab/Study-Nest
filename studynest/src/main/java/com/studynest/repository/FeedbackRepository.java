package com.studynest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studynest.entity.Feedback;

public interface FeedbackRepository
        extends JpaRepository<Feedback, Long> {

}