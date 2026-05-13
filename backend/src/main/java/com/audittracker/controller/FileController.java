package com.audittracker.controller;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.FileCopyUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.File;
import java.io.IOException;
import java.nio.file.Path;

@RestController
@RequestMapping("/uploads")
public class FileController {
    private final Path uploadDir = Path.of("backend/uploads");

    @GetMapping("/{name}")
    public ResponseEntity<byte[]> getFile(@PathVariable String name) throws IOException {
        File f = uploadDir.resolve(name).toFile();
        if (!f.exists())
            return ResponseEntity.notFound().build();
        byte[] data = FileCopyUtils.copyToByteArray(f);
        return ResponseEntity.ok().header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + name + "\"")
                .contentLength(data.length)
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(data);
    }
}
