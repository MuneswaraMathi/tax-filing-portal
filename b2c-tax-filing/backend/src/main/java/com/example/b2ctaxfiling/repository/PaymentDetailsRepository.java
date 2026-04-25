package com.example.b2ctaxfiling.repository;

import com.example.b2ctaxfiling.model.PaymentDetails;
import com.example.b2ctaxfiling.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PaymentDetailsRepository extends JpaRepository<PaymentDetails, Long> {
    Optional<PaymentDetails> findByUser(User user);
    Optional<PaymentDetails> findByEmailIgnoreCase(String email);
}
