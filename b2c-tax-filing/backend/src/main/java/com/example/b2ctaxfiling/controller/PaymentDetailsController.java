package com.example.b2ctaxfiling.controller;

import com.example.b2ctaxfiling.dto.PaymentDetailsResponse;
import com.example.b2ctaxfiling.model.PaymentDetails;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.service.PaymentDetailsService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/payment-details")
public class PaymentDetailsController {

    private static final String SESSION_USER_KEY = "user";

    private final PaymentDetailsService paymentDetailsService;

    public PaymentDetailsController(PaymentDetailsService paymentDetailsService) {
        this.paymentDetailsService = paymentDetailsService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> save(
            @RequestParam String fullName,
            @RequestParam String mobileNumber,
            @RequestParam String email,
            @RequestParam String paymentDate,
            @RequestParam(value = "receipt", required = false) MultipartFile receipt,
            HttpSession session) {

        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        String validationError = validate(fullName, mobileNumber, email, paymentDate);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(Map.of("error", validationError));
        }

        LocalDate date;
        try {
            date = LocalDate.parse(paymentDate);
        } catch (DateTimeParseException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid payment date format (use YYYY-MM-DD)"));
        }

        try {
            PaymentDetailsResponse response = paymentDetailsService.save(
                    user, fullName, mobileNumber, email, date, receipt);
            return ResponseEntity.ok(response);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to process receipt file"));
        }
    }

    @GetMapping
    public ResponseEntity<?> get(HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        Optional<PaymentDetailsResponse> details = paymentDetailsService.findByUser(user);
        if (details.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No payment details found"));
        }
        return ResponseEntity.ok(details.get());
    }

    @GetMapping("/receipt")
    public ResponseEntity<?> downloadReceipt(HttpSession session) {
        User user = (User) session.getAttribute(SESSION_USER_KEY);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Not authenticated"));
        }

        Optional<PaymentDetails> details = paymentDetailsService.findRawByUser(user);
        if (details.isEmpty() || details.get().getReceiptData() == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "No receipt found"));
        }

        PaymentDetails d = details.get();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + d.getReceiptFileName() + "\"")
                .contentType(MediaType.parseMediaType(d.getReceiptContentType()))
                .body(d.getReceiptData());
    }

    private String validate(String fullName, String mobileNumber, String email, String paymentDate) {
        if (fullName == null || fullName.isBlank()) return "Full name is required";
        if (mobileNumber == null || mobileNumber.isBlank()) return "Mobile number is required";
        if (!mobileNumber.matches("^[0-9]{10,15}$")) return "Mobile number must be 10-15 digits";
        if (email == null || email.isBlank()) return "Email is required";
        if (!email.matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) return "Invalid email address";
        if (paymentDate == null || paymentDate.isBlank()) return "Payment date is required";
        return null;
    }
}
