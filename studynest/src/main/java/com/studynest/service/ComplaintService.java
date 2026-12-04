package com.studynest.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.studynest.entity.Complaints;
import com.studynest.repository.ComplaintRepository;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public ComplaintService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    // Save complaint
    public Complaints saveComplaint(Complaints complaint) {
        return complaintRepository.save(complaint);
    }

    // Get all complaints
    public List<Complaints> getAllComplaints() {
        return complaintRepository.findAll();
    }

    // Get user complaints
    public List<Complaints> getUserComplaints(Long userId) {
        return complaintRepository
                .findByUserIdOrderByCreatedAtDesc(userId);
    }

    // Update complaint status
    public Complaints updateStatus(Long id, String status) {

        Complaints complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus(status);

        return complaintRepository.save(complaint);
    }

    // Delete complaint
    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }
}