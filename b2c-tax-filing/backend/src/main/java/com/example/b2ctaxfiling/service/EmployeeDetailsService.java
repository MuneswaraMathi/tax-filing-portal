package com.example.b2ctaxfiling.service;

import com.example.b2ctaxfiling.dto.EmployeeDetailsResponse;
import com.example.b2ctaxfiling.dto.EmployeeDocumentResponse;
import com.example.b2ctaxfiling.model.EmployeeDetails;
import com.example.b2ctaxfiling.model.EmployeeDocument;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.EmployeeDetailsRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeDetailsService {

    private final EmployeeDetailsRepository employeeDetailsRepository;

    public EmployeeDetailsService(EmployeeDetailsRepository employeeDetailsRepository) {
        this.employeeDetailsRepository = employeeDetailsRepository;
    }

    public EmployeeDetailsResponse save(User user, String companyName, String taxFilingYear,
                                        List<MultipartFile> files) throws IOException {
        EmployeeDetails details = employeeDetailsRepository.findByUser(user)
                .orElse(new EmployeeDetails());

        details.setUser(user);
        details.setCompanyName(companyName.trim());
        details.setTaxFilingYear(taxFilingYear.trim());

        // Clear existing documents and replace with new uploads if any provided
        if (files != null && !files.isEmpty()) {
            details.getDocuments().clear();
            for (MultipartFile file : files) {
                if (!file.isEmpty()) {
                    EmployeeDocument doc = new EmployeeDocument(
                            details,
                            file.getOriginalFilename(),
                            file.getContentType(),
                            file.getBytes()
                    );
                    details.getDocuments().add(doc);
                }
            }
        }

        EmployeeDetails saved = employeeDetailsRepository.save(details);
        return toResponse(saved);
    }

    public Optional<EmployeeDetailsResponse> findByUser(User user) {
        return employeeDetailsRepository.findByUser(user).map(this::toResponse);
    }

    public Optional<EmployeeDocument> findDocumentById(Long documentId) {
        return employeeDetailsRepository.findAll().stream()
                .flatMap(ed -> ed.getDocuments().stream())
                .filter(doc -> doc.getId().equals(documentId))
                .findFirst();
    }

    private EmployeeDetailsResponse toResponse(EmployeeDetails d) {
        List<EmployeeDocumentResponse> docResponses = new ArrayList<>();
        for (EmployeeDocument doc : d.getDocuments()) {
            docResponses.add(new EmployeeDocumentResponse(doc.getId(), doc.getFileName(), doc.getContentType()));
        }
        return new EmployeeDetailsResponse(
                d.getId(),
                d.getCompanyName(),
                d.getTaxFilingYear(),
                docResponses
        );
    }
}
