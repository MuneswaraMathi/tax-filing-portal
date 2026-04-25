package com.example.b2ctaxfiling.repository;

import com.example.b2ctaxfiling.model.FilingStatus;
import com.example.b2ctaxfiling.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FilingStatusRepository extends JpaRepository<FilingStatus, Long> {
    List<FilingStatus> findByUser(User user);
    Optional<FilingStatus> findByUserAndFilingYear(User user, String filingYear);
    Optional<FilingStatus> findByEmailIgnoreCaseAndFilingYear(String email, String filingYear);
    Optional<FilingStatus> findFirstByEmailIgnoreCase(String email);
    List<FilingStatus> findByEmailIgnoreCase(String email);
}
