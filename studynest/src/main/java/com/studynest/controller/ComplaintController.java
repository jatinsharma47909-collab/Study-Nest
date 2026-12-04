package com.studynest.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.studynest.entity.Complaints;
import com.studynest.service.ComplaintService;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "http://localhost:5173")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // Student submits complaint
    @PostMapping
    public Complaints saveComplaint(@RequestBody Complaints complaint) {
        return complaintService.saveComplaint(complaint);
    }

    // Admin gets all complaints
    @GetMapping
    public List<Complaints> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    // Get complaints by user ID
    @GetMapping("/user/{userId}")
    public List<Complaints> getUserComplaints(
            @PathVariable Long userId) {
        return complaintService.getUserComplaints(userId);
    }

    // Update complaint status
    @PutMapping("/{id}/status")
    public Complaints updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        return complaintService.updateStatus(
                id, request.get("status"));
    }

    // Delete complaint
    @DeleteMapping("/{id}")
    public String deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return "Complaint deleted successfully";
    }
}