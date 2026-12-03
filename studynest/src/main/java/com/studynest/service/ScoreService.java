package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.studynest.entity.Score;
import com.studynest.repository.ScoreRepository;

@Service
public class ScoreService {

    private final ScoreRepository scoreRepository;

    public ScoreService(ScoreRepository scoreRepository) {
        this.scoreRepository = scoreRepository;
    }

    // Save Score
    public Score saveScore(Score score) {

        score.setWrongAnswers(
            score.getTotalQuestions() - score.getCorrectAnswers()
        );

        score.setScore(score.getCorrectAnswers());

        return scoreRepository.save(score);
    }

    // Get All Scores - Admin
    public List<Score> getAllScores() {
        return scoreRepository.findAll();
    }

    // Get Score By ID
    public Score getScoreById(Long id) {

        return scoreRepository.findById(id)
            .orElseThrow(() ->
                new RuntimeException("Score not found")
            );
    }

    // Get User Scores
    public List<Score> getScoresByUserId(Long userId) {
        return scoreRepository.findByUserId(userId);
    }

    // Delete Score
    public void deleteScore(Long id) {
        scoreRepository.deleteById(id);
    }
}