package com.studynest.dto;

public class MCQAnswerResponse {

    private boolean correct;
    private String message;
    private String correctAnswer;

    public MCQAnswerResponse() {
    }

    public MCQAnswerResponse(boolean correct, String message, String correctAnswer) {
        this.correct = correct;
        this.message = message;
        this.correctAnswer = correctAnswer;
    }

    public boolean isCorrect() {
        return correct;
    }

    public void setCorrect(boolean correct) {
        this.correct = correct;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public void setCorrectAnswer(String correctAnswer) {
        this.correctAnswer = correctAnswer;
    }
}