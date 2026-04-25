package com.example.b2ctaxfiling.controller;

import com.example.b2ctaxfiling.dto.FilingStatusResponse;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.service.FilingStatusService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/filing-status")
public class FilingStatusController {

    private static final String ADMIN_LOGIN = "subbu.repalle@gmail.com";

    private final FilingStatusService filingStatusService;

    public FilingStatusController(FilingStatusService filingStatusService) {
        this.filingStatusService = filingStatusService;
    }

    @PostMapping
    public ResponseEntity<?> save(@RequestBody Map<String, String> body, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return ResponseEntity.status(401).body("Not authenticated");
        if (!ADMIN_LOGIN.equalsIgnoreCase(user.getLogin()))
            return ResponseEntity.status(403).body("Access denied");

        String email = body.get("email");
        String mobileNumber = body.get("mobileNumber");
        String filingYear = body.get("filingYear");
        String status = body.get("status");
        String description = body.get("description");
        String filingDate = body.get("filingDate");

        if (email == null || email.isBlank()) return ResponseEntity.badRequest().body("Email is required");
        if (!email.matches("^[\\w._%+\\-]+@[\\w.\\-]+\\.[a-zA-Z]{2,}$"))
            return ResponseEntity.badRequest().body("Invalid email format");
        if (mobileNumber == null || !mobileNumber.matches("^\\d{10,15}$"))
            return ResponseEntity.badRequest().body("Mobile number must be 10–15 digits");
        if (filingYear == null || filingYear.isBlank()) return ResponseEntity.badRequest().body("Filing year is required");
        if (status == null || status.isBlank()) return ResponseEntity.badRequest().body("Status is required");

        try {
            FilingStatusResponse response = filingStatusService.save(user, email, mobileNumber, filingYear, status, description, filingDate);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid status value");
        }
    }

    @GetMapping
    public ResponseEntity<?> getAll(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return ResponseEntity.status(401).body("Not authenticated");

        String email = user.getLogin();
        List<FilingStatusResponse> records = filingStatusService.findAllByEmail(email);
        return ResponseEntity.ok(records);
    }

    @GetMapping("/by-email")
    public ResponseEntity<?> getByEmail(@RequestParam String email, HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return ResponseEntity.status(401).body("Not authenticated");

        if (email == null || email.isBlank())
            return ResponseEntity.badRequest().body("Email is required");

        List<FilingStatusResponse> records = filingStatusService.findAllByEmail(email.trim());
        return ResponseEntity.ok(records);
    }
}
