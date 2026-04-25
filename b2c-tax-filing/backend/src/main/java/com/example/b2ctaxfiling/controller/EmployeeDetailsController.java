package com.example.b2ctaxfiling.controller;

import com.example.b2ctaxfiling.dto.EmployeeDetailsResponse;
import com.example.b2ctaxfiling.model.EmployeeDocument;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.service.EmployeeDetailsService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/employee-details")
public class EmployeeDetailsController {

    private static final String SESSION_USER_KEY = "user";

    private final EmployeeDetailsService employeeDetailsService;

    public EmployeeDetailsController(EmployeeDetailsService employeeDetailsService) {
        this.employeeDetailsService = employeeDetailsService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> save(
            @RequestParam String companyName,
            @RequestParam String taxFilingYear,
            @RequestParam(value = "documents", required = false) List<MultipartFile> documents,
            HttpSession session) {

        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        String validationError = validate(companyName, taxFilingYear);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(Map.of("error", validationError));
        }

        try {
            EmployeeDetailsResponse response = employeeDetailsService.save(
                    user, companyName, taxFilingYear, documents);
            return ResponseEntity.ok(response);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to process uploaded files"));
        }
    }

    @GetMapping
    public ResponseEntity<?> get(HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        Optional<EmployeeDetailsResponse> details = employeeDetailsService.findByUser(user);
        if (details.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No employee details found"));
        }
        return ResponseEntity.ok(details.get());
    }

    @GetMapping("/documents/{documentId}")
    public ResponseEntity<?> downloadDocument(@PathVariable Long documentId, HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        Optional<EmployeeDocument> doc = employeeDetailsService.findDocumentById(documentId);
        if (doc.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Document not found"));
        }

        EmployeeDocument document = doc.get();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + document.getFileName() + "\"")
                .contentType(MediaType.parseMediaType(document.getContentType()))
                .body(document.getData());
    }

    private String validate(String companyName, String taxFilingYear) {
        if (companyName == null || companyName.isBlank()) {
            return "Company name is required";
        }
        if (taxFilingYear == null || taxFilingYear.isBlank()) {
            return "Tax filing year is required";
        }
        return null;
    }
}
