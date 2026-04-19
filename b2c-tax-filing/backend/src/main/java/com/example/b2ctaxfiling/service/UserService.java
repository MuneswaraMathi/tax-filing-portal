package com.example.b2ctaxfiling.service;

import com.example.b2ctaxfiling.dto.LoginRequest;
import com.example.b2ctaxfiling.dto.RegisterRequest;
import com.example.b2ctaxfiling.model.User;
import com.example.b2ctaxfiling.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User register(RegisterRequest dto) {
        if (userRepository.findByLogin(dto.getLogin()).isPresent()) {
            throw new IllegalArgumentException("Login already taken");
        }
        if (!dto.getPassword().equals(dto.getConfirmPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }
        User user = new User(dto.getFullName(), dto.getLogin(), dto.getPassword(), dto.getMobileNumber());
        return userRepository.save(user);
    }

    public User login(LoginRequest dto) {
        User user = userRepository.findByLogin(dto.getLogin())
                .orElseThrow(() -> new IllegalArgumentException("Invalid login or password"));
        if (!user.getPassword().equals(dto.getPassword())) {
            throw new IllegalArgumentException("Invalid login or password");
        }
        return user;
    }
}
