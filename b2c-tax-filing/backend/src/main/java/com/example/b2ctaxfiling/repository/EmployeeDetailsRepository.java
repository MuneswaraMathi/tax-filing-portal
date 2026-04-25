package com.example.b2ctaxfiling.repository;

import com.example.b2ctaxfiling.model.EmployeeDetails;
import com.example.b2ctaxfiling.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeDetailsRepository extends JpaRepository<EmployeeDetails, Long> {
    Optional<EmployeeDetails> findByUser(User user);
}
