package com.example.b2ctaxfiling.controller;

import com.example.b2ctaxfiling.dto.ClientDetailsResponse;
import com.example.b2ctaxfiling.dto.EmployeeDetailsResponse;
import com.example.b2ctaxfiling.dto.FilingStatusResponse;
import com.example.b2ctaxfiling.dto.PaymentDetailsResponse;
import com.example.b2ctaxfiling.dto.PersonalDetailsResponse;
import com.example.b2ctaxfiling.model.PersonalDetails;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.PersonalDetailsRepository;
import com.example.b2ctaxfiling.service.EmployeeDetailsService;
import com.example.b2ctaxfiling.service.FilingStatusService;
import com.example.b2ctaxfiling.service.PaymentDetailsService;
import com.example.b2ctaxfiling.service.PersonalDetailsService;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/client-details")
public class ClientDetailsController {

    private static final String ADMIN_LOGIN = "subbu.repalle@gmail.com";

    private final PersonalDetailsService personalDetailsService;
    private final EmployeeDetailsService employeeDetailsService;
    private final PaymentDetailsService paymentDetailsService;
    private final PersonalDetailsRepository personalDetailsRepository;
    private final FilingStatusService filingStatusService;

    public ClientDetailsController(PersonalDetailsService personalDetailsService,
                                   EmployeeDetailsService employeeDetailsService,
                                   PaymentDetailsService paymentDetailsService,
                                   PersonalDetailsRepository personalDetailsRepository,
                                   FilingStatusService filingStatusService) {
        this.personalDetailsService = personalDetailsService;
        this.employeeDetailsService = employeeDetailsService;
        this.paymentDetailsService = paymentDetailsService;
        this.personalDetailsRepository = personalDetailsRepository;
        this.filingStatusService = filingStatusService;
    }

    @GetMapping
    public ResponseEntity<?> getClientDetails(HttpSession session) {
        User user = (User) session.getAttribute("user");
        if (user == null) return ResponseEntity.status(401).body("Not authenticated");

        PersonalDetailsResponse personal = personalDetailsService.findByUser(user).orElse(null);
        EmployeeDetailsResponse employee = employeeDetailsService.findByUser(user).orElse(null);
        PaymentDetailsResponse payment = paymentDetailsService.findByUser(user).orElse(null);
        List<FilingStatusResponse> filingStatuses = filingStatusService.findAllByUser(user);

        return ResponseEntity.ok(new ClientDetailsResponse(personal, employee, payment, filingStatuses));
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchByEmail(@RequestParam String email, HttpSession session) {
        User sessionUser = (User) session.getAttribute("user");
        if (sessionUser == null) return ResponseEntity.status(401).body("Not authenticated");
        if (!ADMIN_LOGIN.equalsIgnoreCase(sessionUser.getLogin()))
            return ResponseEntity.status(403).body("Access denied");

        if (email == null || email.isBlank())
            return ResponseEntity.badRequest().body("Email is required");

        PersonalDetails pd = personalDetailsRepository.findByEmailIgnoreCase(email.trim())
                .orElse(null);

        if (pd == null) return ResponseEntity.status(404).body("No client found with email: " + email);

        User targetUser = pd.getUser();
        PersonalDetailsResponse personal = personalDetailsService.findByEmail(email.trim()).orElse(null);
        EmployeeDetailsResponse employee = employeeDetailsService.findByUser(targetUser).orElse(null);
        PaymentDetailsResponse payment = paymentDetailsService.findByEmail(email.trim()).orElse(null);
        List<FilingStatusResponse> filingStatuses = filingStatusService.findAllByEmail(email.trim());

        return ResponseEntity.ok(new ClientDetailsResponse(personal, employee, payment, filingStatuses));
    }
}
