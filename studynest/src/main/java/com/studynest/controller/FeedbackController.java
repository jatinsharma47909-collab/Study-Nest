package com.studynest.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.studynest.entity.Feedback;
import com.studynest.service.FeedbackService;

@RestController
@RequestMapping("/api/feedbacks")
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(
            FeedbackService feedbackService) {

        this.feedbackService = feedbackService;
    }

    // Student: Submit Feedback
    @PostMapping
    public Feedback saveFeedback(
            @RequestBody Feedback feedback) {

        return feedbackService.saveFeedback(feedback);
    }

    // Admin: View Feedback
    @GetMapping
    public List<Feedback> getAllFeedback() {

        return feedbackService.getAllFeedback();
    }
}