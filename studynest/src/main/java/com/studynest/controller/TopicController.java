package com.studynest.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.studynest.entity.Topic;
import com.studynest.service.TopicService;

@RestController
@RequestMapping("/api/topics")
public class TopicController {

    private final TopicService topicService;

    public TopicController(TopicService topicService) {
        this.topicService = topicService;
    }

    // Add topic
    @PostMapping
    public Topic addTopic(@RequestBody Topic topic) {
        return topicService.addTopic(topic);
    }

    // Get all topics
    @GetMapping
    public List<Topic> getAllTopics() {
        return topicService.getAllTopics();
    }

    // Get topic by ID
    @GetMapping("/{id}")
    public Topic getTopicById(@PathVariable Long id) {
        return topicService.getTopicById(id);
    }

    // Get topics by course ID
    @GetMapping("/course/{courseId}")
    public List<Topic> getTopicsByCourseId(@PathVariable Long courseId) {
        return topicService.getTopicsByCourseId(courseId);
    }

    // Update topic
    @PutMapping("/{id}")
    public Topic updateTopic(@PathVariable Long id, @RequestBody Topic topic) {
        return topicService.updateTopic(id, topic);
    }

    // Delete topic
    @DeleteMapping("/{id}")
    public String deleteTopic(@PathVariable Long id) {
        topicService.deleteTopic(id);
        return "Topic deleted successfully";
    }
}