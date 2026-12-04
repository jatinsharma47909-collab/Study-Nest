package com.studynest.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.studynest.entity.Complaints;

public interface ComplaintRepository

        extends JpaRepository<Complaints, Long> {

    List<Complaints> findByUserIdOrderByCreatedAtDesc(Long userId);
}