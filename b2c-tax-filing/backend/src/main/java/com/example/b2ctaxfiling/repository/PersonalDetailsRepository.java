package com.example.b2ctaxfiling.repository;

import com.example.b2ctaxfiling.model.PersonalDetails;
import com.example.b2ctaxfiling.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PersonalDetailsRepository extends JpaRepository<PersonalDetails, Long> {
    Optional<PersonalDetails> findByUser(User user);
    Optional<PersonalDetails> findByEmailIgnoreCase(String email);
}
