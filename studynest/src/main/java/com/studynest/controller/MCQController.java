package com.studynest.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.studynest.entity.MCQ;
import com.studynest.service.MCQService;
import com.studynest.dto.MCQAnswerRequest;
import com.studynest.dto.MCQAnswerResponse;

@RestController
@RequestMapping("/api/mcqs")
@CrossOrigin(origins = "http://localhost:5173")
public class MCQController {

    private final MCQService mcqService;

    public MCQController(MCQService mcqService) {

        this.mcqService = mcqService;
    }

    // Admin Add MCQ
    @PostMapping
    public MCQ addMCQ(@RequestBody MCQ mcq) {

        return mcqService.addMCQ(mcq);
    }

    // Get All MCQs
    @GetMapping
    public List<MCQ> getAllMCQs() {

        return mcqService.getAllMCQs();
    }

    // Get MCQ By ID
    @GetMapping("/{id}")
    public MCQ getMCQById(@PathVariable Long id) {

        return mcqService.getMCQById(id);
    }

    // Get MCQs By Topic
    @GetMapping("/topic/{topicId}")
    public List<MCQ> getMCQsByTopicId(
            @PathVariable Long topicId) {

        return mcqService.getMCQsByTopicId(topicId);
    }

    // Get MCQs By Course
    @GetMapping("/course/{courseId}")
    public List<MCQ> getMCQsByCourseId(
            @PathVariable Long courseId) {

        return mcqService.getMCQsByCourseId(courseId);
    }

    // Get MCQs By Course And Topic
    @GetMapping("/course/{courseId}/topic/{topicId}")
    public List<MCQ> getMCQsByCourseAndTopic(
            @PathVariable Long courseId,
            @PathVariable Long topicId) {

        return mcqService.getMCQsByCourseAndTopic(
                courseId, topicId);
    }

    // Admin Update MCQ
    @PutMapping("/{id}")
    public MCQ updateMCQ(
            @PathVariable Long id,
            @RequestBody MCQ mcq) {

        return mcqService.updateMCQ(id, mcq);
    }

    // Admin Delete MCQ
    @DeleteMapping("/{id}")
    public String deleteMCQ(@PathVariable Long id) {

        mcqService.deleteMCQ(id);

        return "MCQ deleted successfully";
    }

    // User Check Answer
    @PostMapping("/check-answer")
    public MCQAnswerResponse checkAnswer(
            @RequestBody MCQAnswerRequest request) {

        return mcqService.checkAnswer(request);
    }
}