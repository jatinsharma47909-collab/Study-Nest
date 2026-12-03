package com.studynest.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.studynest.entity.Material;
import com.studynest.repository.MaterialRepository;

@Service
public class MaterialService {

    private final MaterialRepository materialRepository;

    private final Path uploadPath = Paths.get("uploads/materials");

    public MaterialService(MaterialRepository materialRepository) {
        this.materialRepository = materialRepository;
    }

    // Upload PDF
    public Material addMaterial(String title, String subject,
                                MultipartFile file) throws IOException {

        if (file.isEmpty()) {
            throw new RuntimeException("Please select a PDF file");
        }

        if (!"application/pdf".equals(file.getContentType())) {
            throw new RuntimeException("Only PDF files are allowed");
        }

        Files.createDirectories(uploadPath);

        String fileName = UUID.randomUUID() + ".pdf";

        Path filePath = uploadPath.resolve(fileName);

        try (var inputStream = file.getInputStream()) {
            Files.copy(inputStream, filePath);
        }

        Material material = new Material();

        material.setTitle(title);
        material.setSubject(subject);
        material.setFileName(fileName);
        material.setFileUrl("/api/materials/download/" + fileName);

        return materialRepository.save(material);
    }

    // Get All Materials
    public List<Material> getAllMaterials() {
        return materialRepository.findAll();
    }

    // Get Materials By Subject
    public List<Material> getMaterialsBySubject(String subject) {
        return materialRepository.findAll()
                .stream()
                .filter(material ->
                    subject.equalsIgnoreCase(material.getSubject()))
                .toList();
    }

    // Delete Material
    public void deleteMaterial(Long id) throws IOException {

        Material material = materialRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Material not found"));

        String fileName = material.getFileName();

        if (!fileName.matches("[a-fA-F0-9-]{36}\\.pdf")) {
            throw new RuntimeException("Invalid file name");
        }

        Path filePath = uploadPath.resolve(fileName).normalize();

        Files.deleteIfExists(filePath);

        materialRepository.delete(material);
    }
}