package com.studynest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.studynest.entity.Material;

public interface MaterialRepository extends JpaRepository<Material, Long> {

}