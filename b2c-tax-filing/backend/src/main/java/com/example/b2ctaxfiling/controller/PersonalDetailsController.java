package com.example.b2ctaxfiling.controller;

import com.example.b2ctaxfiling.dto.PersonalDetailsRequest;
import com.example.b2ctaxfiling.dto.PersonalDetailsResponse;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.service.PersonalDetailsService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/personal-details")
public class PersonalDetailsController {

    private static final String SESSION_USER_KEY = "user";

    private final PersonalDetailsService personalDetailsService;

    public PersonalDetailsController(PersonalDetailsService personalDetailsService) {
        this.personalDetailsService = personalDetailsService;
    }

    @PostMapping
    public ResponseEntity<?> save(@RequestBody PersonalDetailsRequest request, HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        String validationError = validate(request);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(Map.of("error", validationError));
        }

        PersonalDetailsResponse response = personalDetailsService.save(user, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<?> get(HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        Optional<PersonalDetailsResponse> details = personalDetailsService.findByUser(user);
        if (details.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No personal details found"));
        }
        return ResponseEntity.ok(details.get());
    }

    private String validate(PersonalDetailsRequest req) {
        if (req.getFullName() == null || req.getFullName().isBlank()) {
            return "Full name is required";
        }
        if (req.getAddress() == null || req.getAddress().isBlank()) {
            return "Address is required";
        }
        if (req.getMobileNumber() == null || req.getMobileNumber().isBlank()) {
            return "Mobile number is required";
        }
        if (!req.getMobileNumber().matches("^[0-9]{10,15}$")) {
            return "Mobile number must be 10-15 digits";
        }
        if (req.getEmail() == null || req.getEmail().isBlank()) {
            return "Email is required";
        }
        if (!req.getEmail().matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) {
            return "Invalid email address";
        }
        return null;
    }
}
