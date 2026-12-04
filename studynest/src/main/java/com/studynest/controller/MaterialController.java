package com.studynest.controller;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.studynest.entity.Material;
import com.studynest.service.MaterialService;

@RestController
@RequestMapping("/api/materials")
@CrossOrigin(origins = "http://localhost:5173")
public class MaterialController {

    private final MaterialService materialService;

    public MaterialController(MaterialService materialService) {
        this.materialService = materialService;
    }

    // Upload PDF
    @PostMapping("/upload")
    public Material uploadMaterial(
            @RequestParam("title") String title,
            @RequestParam("subject") String subject,
            @RequestParam("file") MultipartFile file)
            throws IOException {

        return materialService.addMaterial(title, subject, file);
    }

    // Get All Materials
    @GetMapping
    public List<Material> getAllMaterials() {
        return materialService.getAllMaterials();
    }

    // Get Materials By Subject
    @GetMapping("/subject/{subject}")
    public List<Material> getMaterialsBySubject(
            @PathVariable String subject) {

        return materialService.getMaterialsBySubject(subject);
    }

    // Download PDF
    @GetMapping("/download/{fileName}")
    public ResponseEntity<Resource> downloadFile(
            @PathVariable String fileName) throws IOException {

        if (!fileName.matches("[a-fA-F0-9-]{36}\\.pdf")) {
            return ResponseEntity.badRequest().build();
        }

        Path filePath = Paths.get("uploads/materials")
                .resolve(fileName)
                .normalize();

        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "attachment; filename=\"" + fileName + "\""
                )
                .body(resource);
    }

    // Delete Material
    @DeleteMapping("/{id}")
    public String deleteMaterial(@PathVariable Long id)
            throws IOException {

        materialService.deleteMaterial(id);

        return "Material Deleted Successfully";
    }
}