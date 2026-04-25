package com.example.b2ctaxfiling.service;

import com.example.b2ctaxfiling.dto.PersonalDetailsRequest;
import com.example.b2ctaxfiling.dto.PersonalDetailsResponse;
import com.example.b2ctaxfiling.model.PersonalDetails;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.PersonalDetailsRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PersonalDetailsService {

    private final PersonalDetailsRepository personalDetailsRepository;

    public PersonalDetailsService(PersonalDetailsRepository personalDetailsRepository) {
        this.personalDetailsRepository = personalDetailsRepository;
    }

    public PersonalDetailsResponse save(User user, PersonalDetailsRequest request) {
        PersonalDetails details = personalDetailsRepository
                .findByEmailIgnoreCase(request.getEmail().trim())
                .orElse(new PersonalDetails());

        details.setUser(user);
        details.setFullName(request.getFullName().trim());
        details.setAddress(request.getAddress().trim());
        details.setCompanyName(request.getCompanyName() != null ? request.getCompanyName().trim() : null);
        details.setMobileNumber(request.getMobileNumber().trim());
        details.setEmail(request.getEmail().trim().toLowerCase());

        PersonalDetails saved = personalDetailsRepository.save(details);
        return toResponse(saved);
    }

    public Optional<PersonalDetailsResponse> findByUser(User user) {
        return personalDetailsRepository.findByUser(user).map(this::toResponse);
    }

    public Optional<PersonalDetailsResponse> findByEmail(String email) {
        return personalDetailsRepository.findByEmailIgnoreCase(email).map(this::toResponse);
    }

    private PersonalDetailsResponse toResponse(PersonalDetails d) {
        return new PersonalDetailsResponse(
                d.getId(),
                d.getFullName(),
                d.getAddress(),
                d.getCompanyName(),
                d.getMobileNumber(),
                d.getEmail()
        );
    }
}
