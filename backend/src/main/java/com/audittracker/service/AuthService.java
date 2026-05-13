package com.audittracker.service;

import com.audittracker.dto.AuthRequest;
import com.audittracker.dto.AuthResponse;
import com.audittracker.entity.User;
import com.audittracker.repository.UserRepository;
import com.audittracker.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthResponse register(AuthRequest req) {
        if (req.getName() == null || req.getName().trim().isEmpty()) {
            throw new RuntimeException("Name is required");
        }
        if (req.getEmail() == null || req.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required");
        }
        if (req.getPassword() == null || req.getPassword().trim().isEmpty()) {
            throw new RuntimeException("Password is required");
        }
        if (userRepository.findByEmail(req.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        User u = new User();
        u.setName(req.getName().trim());
        u.setEmail(req.getEmail().trim());
        u.setPassword(passwordEncoder.encode(req.getPassword()));
        u.setRole("USER");
        userRepository.save(u);
        String token = jwtUtil.generateToken(u.getEmail(), u.getRole());
        return new AuthResponse(token);
    }

    public AuthResponse login(AuthRequest req) {
        if (req.getEmail() == null || req.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required");
        }
        if (req.getPassword() == null || req.getPassword().trim().isEmpty()) {
            throw new RuntimeException("Password is required");
        }

        Optional<User> opt = userRepository.findByEmail(req.getEmail().trim());
        if (opt.isEmpty())
            throw new RuntimeException("Invalid credentials");
        User u = opt.get();
        if (!passwordEncoder.matches(req.getPassword(), u.getPassword()))
            throw new RuntimeException("Invalid credentials");
        String token = jwtUtil.generateToken(u.getEmail(), u.getRole());
        return new AuthResponse(token);
    }
}
