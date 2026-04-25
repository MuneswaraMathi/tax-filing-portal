package com.example.b2ctaxfiling.service;

import com.example.b2ctaxfiling.dto.PaymentDetailsResponse;
import com.example.b2ctaxfiling.model.PaymentDetails;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.PaymentDetailsRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.util.Optional;

@Service
public class PaymentDetailsService {

    private final PaymentDetailsRepository paymentDetailsRepository;

    public PaymentDetailsService(PaymentDetailsRepository paymentDetailsRepository) {
        this.paymentDetailsRepository = paymentDetailsRepository;
    }

    public PaymentDetailsResponse save(User user, String fullName, String mobileNumber,
                                       String email, LocalDate paymentDate,
                                       MultipartFile receipt) throws IOException {
        PaymentDetails details = paymentDetailsRepository.findByUser(user)
                .orElse(new PaymentDetails());

        details.setUser(user);
        details.setFullName(fullName.trim());
        details.setMobileNumber(mobileNumber.trim());
        details.setEmail(email.trim().toLowerCase());
        details.setPaymentDate(paymentDate);

        if (receipt != null && !receipt.isEmpty()) {
            details.setReceiptFileName(receipt.getOriginalFilename());
            details.setReceiptContentType(receipt.getContentType());
            details.setReceiptData(receipt.getBytes());
        }

        PaymentDetails saved = paymentDetailsRepository.save(details);
        return toResponse(saved);
    }

    public Optional<PaymentDetailsResponse> findByUser(User user) {
        return paymentDetailsRepository.findByUser(user).map(this::toResponse);
    }

    public Optional<PaymentDetailsResponse> findByEmail(String email) {
        return paymentDetailsRepository.findByEmailIgnoreCase(email).map(this::toResponse);
    }

    public Optional<PaymentDetails> findRawByUser(User user) {
        return paymentDetailsRepository.findByUser(user);
    }

    private PaymentDetailsResponse toResponse(PaymentDetails d) {
        return new PaymentDetailsResponse(
                d.getId(),
                d.getFullName(),
                d.getMobileNumber(),
                d.getEmail(),
                d.getPaymentDate() != null ? d.getPaymentDate().toString() : null,
                d.getReceiptFileName(),
                d.getReceiptContentType()
        );
    }
}
