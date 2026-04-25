package com.example.b2ctaxfiling.repository;

import com.example.b2ctaxfiling.model.EmployeeDocument;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeDocumentRepository extends JpaRepository<EmployeeDocument, Long> {
}
