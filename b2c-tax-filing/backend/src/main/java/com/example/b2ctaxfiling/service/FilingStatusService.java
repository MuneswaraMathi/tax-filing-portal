package com.example.b2ctaxfiling.service;

import com.example.b2ctaxfiling.dto.FilingStatusResponse;
import com.example.b2ctaxfiling.model.FilingStatus;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.FilingStatusRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FilingStatusService {

    private final FilingStatusRepository filingStatusRepository;

    public FilingStatusService(FilingStatusRepository filingStatusRepository) {
        this.filingStatusRepository = filingStatusRepository;
    }

    public FilingStatusResponse save(User user, String email, String mobileNumber,
                                     String filingYear, String statusStr, String description,
                                     String filingDateStr) {
        FilingStatus record = filingStatusRepository
                .findFirstByEmailIgnoreCase(email.trim())
                .orElse(new FilingStatus());

        record.setUser(user);
        record.setEmail(email.trim().toLowerCase());
        record.setMobileNumber(mobileNumber.trim());
        record.setFilingYear(filingYear.trim());
        record.setStatus(FilingStatus.Status.valueOf(statusStr));
        record.setDescription(description != null ? description.trim() : null);
        record.setFilingDate(filingDateStr != null && !filingDateStr.isBlank()
                ? LocalDate.parse(filingDateStr.trim()) : null);

        FilingStatus saved = filingStatusRepository.save(record);
        return toResponse(saved);
    }

    public List<FilingStatusResponse> findAllByUser(User user) {
        return filingStatusRepository.findByUser(user)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<FilingStatusResponse> findAllByEmail(String email) {
        return filingStatusRepository.findByEmailIgnoreCase(email)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private FilingStatusResponse toResponse(FilingStatus f) {
        return new FilingStatusResponse(
                f.getId(),
                f.getEmail(),
                f.getMobileNumber(),
                f.getFilingYear(),
                f.getStatus().name(),
                f.getDescription(),
                f.getFilingDate() != null ? f.getFilingDate().toString() : null
        );
    }
}
