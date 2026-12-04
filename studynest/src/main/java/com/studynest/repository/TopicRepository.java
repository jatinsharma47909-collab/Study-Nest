package com.studynest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studynest.entity.Topic;

public interface TopicRepository extends JpaRepository<Topic, Long> {

}