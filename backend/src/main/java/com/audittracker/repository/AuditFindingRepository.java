package com.audittracker.repository;

import com.audittracker.entity.AuditFinding;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditFindingRepository extends JpaRepository<AuditFinding, Long> {
    List<AuditFinding> findByTitleContainingIgnoreCase(String title);

    List<AuditFinding> findByStatus(String status);

    List<AuditFinding> findBySeverity(String severity);

    List<AuditFinding> findByOwnerEmail(String ownerEmail);

    List<AuditFinding> findByOwnerEmailAndTitleContainingIgnoreCase(String ownerEmail, String title);
}
