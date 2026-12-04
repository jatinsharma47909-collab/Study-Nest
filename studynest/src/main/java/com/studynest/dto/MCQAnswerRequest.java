package com.studynest.dto;

public class MCQAnswerRequest {

    private Long mcqId;
    private String selectedAnswer;

    public MCQAnswerRequest() {
    }

    public MCQAnswerRequest(Long mcqId, String selectedAnswer) {
        this.mcqId = mcqId;
        this.selectedAnswer = selectedAnswer;
    }

    public Long getMcqId() {
        return mcqId;
    }

    public void setMcqId(Long mcqId) {
        this.mcqId = mcqId;
    }

    public String getSelectedAnswer() {
        return selectedAnswer;
    }

    public void setSelectedAnswer(String selectedAnswer) {
        this.selectedAnswer = selectedAnswer;
    }
}