package com.audittracker.controller;

import com.audittracker.dto.FindingDTO;
import com.audittracker.entity.AuditFinding;
import com.audittracker.service.FindingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/findings")
public class FindingController {
    @Autowired
    private FindingService findingService;

    private final Path uploadDir = Paths.get("backend/uploads");

    public FindingController() throws IOException {
        Files.createDirectories(uploadDir);
    }

    @GetMapping
    public List<FindingDTO> listAll() {
        return findingService.listAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<FindingDTO> get(@PathVariable Long id) {
        FindingDTO f = findingService.get(id);
        if (f == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(f);
    }

    @PostMapping(consumes = { "multipart/form-data" })
    public ResponseEntity<FindingDTO> create(@RequestPart("data") AuditFinding data,
            @RequestPart(value = "file", required = false) MultipartFile file) throws IOException {
        if (file != null && !file.isEmpty()) {
            String filename = System.currentTimeMillis() + "_" + StringUtils.cleanPath(file.getOriginalFilename());
            Path dest = uploadDir.resolve(filename);
            file.transferTo(dest);
            data.setAttachment(filename);
        }
        return ResponseEntity.ok(findingService.create(data));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FindingDTO> update(@PathVariable Long id, @RequestBody AuditFinding in) {
        FindingDTO updated = findingService.update(id, in);
        if (updated == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        findingService.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/search")
    public List<FindingDTO> search(@RequestParam String q) {
        return findingService.searchByTitle(q);
    }
}
