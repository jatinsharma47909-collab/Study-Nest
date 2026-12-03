package com.studynest.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.Score;

public interface ScoreRepository extends JpaRepository<Score, Long> {

    List<Score> findByUserId(Long userId);

}