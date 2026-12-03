package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.studynest.dto.MCQAnswerRequest;
import com.studynest.dto.MCQAnswerResponse;
import com.studynest.entity.MCQ;
import com.studynest.repository.MCQRepository;

@Service
public class MCQService {

    private final MCQRepository mcqRepository;

    public MCQService(MCQRepository mcqRepository) {
        this.mcqRepository = mcqRepository;
    }

    // Validate MCQ
    private void validateMCQ(MCQ mcq) {

        if (mcq.getCourseId() == null ||
            mcq.getTopicId() == null ||
            mcq.getQuestion() == null ||
            mcq.getQuestion().isBlank() ||
            mcq.getOptionA() == null ||
            mcq.getOptionA().isBlank() ||
            mcq.getOptionB() == null ||
            mcq.getOptionB().isBlank() ||
            mcq.getOptionC() == null ||
            mcq.getOptionC().isBlank() ||
            mcq.getOptionD() == null ||
            mcq.getOptionD().isBlank() ||
            mcq.getCorrectAnswer() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please fill all fields"
            );
        }

        String answer = mcq.getCorrectAnswer();

        if (!answer.equals(mcq.getOptionA()) &&
            !answer.equals(mcq.getOptionB()) &&
            !answer.equals(mcq.getOptionC()) &&
            !answer.equals(mcq.getOptionD())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a valid correct answer"
            );
        }
    }

    // Add New MCQ
    public MCQ addMCQ(MCQ mcq) {

        validateMCQ(mcq);

        mcq.setId(null);

        return mcqRepository.save(mcq);
    }

    // Get All MCQs
    public List<MCQ> getAllMCQs() {

        return mcqRepository.findAll();
    }

    // Get MCQ By ID
    public MCQ getMCQById(Long id) {

        return mcqRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "MCQ not found"
                    )
                );
    }

    // Get MCQs By Topic
    public List<MCQ> getMCQsByTopicId(Long topicId) {

        return mcqRepository.findByTopicId(topicId);
    }

    // Get MCQs By Course
    public List<MCQ> getMCQsByCourseId(Long courseId) {

        return mcqRepository.findByCourseId(courseId);
    }

    // Get MCQs By Course And Topic
    public List<MCQ> getMCQsByCourseAndTopic(
            Long courseId, Long topicId) {

        return mcqRepository.findByCourseIdAndTopicId(
                courseId, topicId);
    }

    // Update MCQ
    public MCQ updateMCQ(Long id, MCQ mcq) {

        validateMCQ(mcq);

        MCQ existingMCQ = getMCQById(id);

        existingMCQ.setQuestion(mcq.getQuestion());

        existingMCQ.setOptionA(mcq.getOptionA());

        existingMCQ.setOptionB(mcq.getOptionB());

        existingMCQ.setOptionC(mcq.getOptionC());

        existingMCQ.setOptionD(mcq.getOptionD());

        existingMCQ.setCorrectAnswer(
                mcq.getCorrectAnswer());

        existingMCQ.setCourseId(mcq.getCourseId());

        existingMCQ.setTopicId(mcq.getTopicId());

        return mcqRepository.save(existingMCQ);
    }

    // Delete MCQ
    public void deleteMCQ(Long id) {

        MCQ mcq = getMCQById(id);

        mcqRepository.delete(mcq);
    }

    // Check Answer
    public MCQAnswerResponse checkAnswer(
            MCQAnswerRequest request) {

        MCQ mcq = getMCQById(request.getMcqId());

        boolean correct = mcq.getCorrectAnswer()
                .equals(request.getSelectedAnswer());

        return new MCQAnswerResponse(
                correct,
                correct ? "Correct Answer!" : "Wrong Answer!",
                mcq.getCorrectAnswer()
        );
    }
}