package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.studynest.entity.Topic;
import com.studynest.repository.TopicRepository;

@Service
public class TopicService {

    private final TopicRepository topicRepository;

    public TopicService(TopicRepository topicRepository) {
        this.topicRepository = topicRepository;
    }

    // Add topic
    public Topic addTopic(Topic topic) {
        return topicRepository.save(topic);
    }

    // Get all topics
    public List<Topic> getAllTopics() {
        return topicRepository.findAll();
    }

    // Get topic by ID
    public Topic getTopicById(Long id) {
        return topicRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
    }

    // Get topics by course ID
    public List<Topic> getTopicsByCourseId(Long courseId) {
        return topicRepository.findAll()
                .stream()
                .filter(topic -> topic.getCourseId().equals(courseId))
                .toList();
    }

    // Update topic
    public Topic updateTopic(Long id, Topic topic) {

        Topic existingTopic = getTopicById(id);

        existingTopic.setName(topic.getName());
        existingTopic.setDescription(topic.getDescription());
        existingTopic.setVideoUrl(topic.getVideoUrl());
        existingTopic.setPdfUrl(topic.getPdfUrl());
        existingTopic.setCourseId(topic.getCourseId());

        return topicRepository.save(existingTopic);
    }

    // Delete topic
    public void deleteTopic(Long id) {
        topicRepository.deleteById(id);
    }
}