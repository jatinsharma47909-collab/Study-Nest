package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import com.studynest.entity.Feedback;
import com.studynest.repository.FeedbackRepository;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(
            FeedbackRepository feedbackRepository) {

        this.feedbackRepository = feedbackRepository;
    }

    // Save Student Feedback
    public Feedback saveFeedback(Feedback feedback) {

        if (feedback.getUserId() == null ||
            feedback.getUserId() <= 0) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "User ID is required"
            );
        }

        if (feedback.getRating() < 1 ||
            feedback.getRating() > 5) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Rating must be between 1 and 5"
            );
        }

        if (feedback.getMessage() == null ||
            feedback.getMessage().isBlank() ||
            feedback.getMessage().length() > 2000) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Feedback must contain 1 to 2000 characters"
            );
        }

        feedback.setId(null);

        return feedbackRepository.save(feedback);
    }

    // Admin: View All Feedback
    public List<Feedback> getAllFeedback() {

        return feedbackRepository.findAll();
    }
}