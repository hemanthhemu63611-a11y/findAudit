package com.audittracker.service;

import com.audittracker.dto.FindingDTO;
import com.audittracker.entity.AuditFinding;
import com.audittracker.repository.AuditFindingRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

@Service
public class FindingService {
    @Autowired
    private AuditFindingRepository repo;

    public List<FindingDTO> listAll() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email == null)
            return List.of();
        return repo.findByOwnerEmail(email).stream().map(this::toDto).collect(Collectors.toList());
    }

    public FindingDTO get(Long id) {
        Optional<AuditFinding> o = repo.findById(id);
        if (o.isEmpty())
            return null;
        AuditFinding f = o.get();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email == null || !email.equals(f.getOwnerEmail()))
            return null;
        return toDto(f);
    }

    public FindingDTO create(AuditFinding f) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email != null)
            f.setOwnerEmail(email);
        AuditFinding saved = repo.save(f);
        return toDto(saved);
    }

    public FindingDTO update(Long id, AuditFinding in) {
        Optional<AuditFinding> o = repo.findById(id);
        if (o.isEmpty())
            return null;
        AuditFinding ex = o.get();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email == null || !email.equals(ex.getOwnerEmail()))
            return null;
        ex.setTitle(in.getTitle());
        ex.setDescription(in.getDescription());
        ex.setCategory(in.getCategory());
        ex.setSeverity(in.getSeverity());
        ex.setStatus(in.getStatus());
        if (in.getAttachment() != null)
            ex.setAttachment(in.getAttachment());
        repo.save(ex);
        return toDto(ex);
    }

    public void delete(Long id) {
        Optional<AuditFinding> o = repo.findById(id);
        if (o.isEmpty())
            return;
        AuditFinding ex = o.get();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email == null || !email.equals(ex.getOwnerEmail()))
            return;
        repo.deleteById(id);
    }

    public List<FindingDTO> searchByTitle(String title) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth != null ? String.valueOf(auth.getPrincipal()) : null;
        if (email == null)
            return List.of();
        return repo.findByOwnerEmailAndTitleContainingIgnoreCase(email, title).stream().map(this::toDto)
                .collect(Collectors.toList());
    }

    private FindingDTO toDto(AuditFinding f) {
        FindingDTO d = new FindingDTO();
        BeanUtils.copyProperties(f, d);
        return d;
    }
}
