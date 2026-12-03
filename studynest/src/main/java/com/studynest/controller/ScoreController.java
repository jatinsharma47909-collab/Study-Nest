package com.studynest.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.studynest.entity.Score;
import com.studynest.service.ScoreService;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin(origins = "http://localhost:5173")
public class ScoreController {

    private final ScoreService scoreService;

    public ScoreController(ScoreService scoreService) {
        this.scoreService = scoreService;
    }

    // Save Student Score
    @PostMapping
    public Score saveScore(@RequestBody Score score) {
        return scoreService.saveScore(score);
    }

    // Admin: View All Scores
    @GetMapping
    public List<Score> getAllScores() {
        return scoreService.getAllScores();
    }

    // Get Score By ID
    @GetMapping("/{id}")
    public Score getScoreById(@PathVariable Long id) {
        return scoreService.getScoreById(id);
    }

    // Student: View Own Scores
    @GetMapping("/user/{userId}")
    public List<Score> getScoresByUserId(@PathVariable Long userId) {
        return scoreService.getScoresByUserId(userId);
    }

    // Delete Score
    @DeleteMapping("/{id}")
    public String deleteScore(@PathVariable Long id) {
        scoreService.deleteScore(id);
        return "Score deleted successfully";
    }
}