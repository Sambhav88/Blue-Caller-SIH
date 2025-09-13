package com.bluecollar.serviceapp.controller;

import com.bluecollar.serviceapp.dto.MessageResponse;
import com.bluecollar.serviceapp.model.*;
import com.bluecollar.serviceapp.repository.*;
import com.bluecollar.serviceapp.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private PaymentService paymentService;

    @Value("${app.commission.default-rate}")
    private Double currentCommissionRate;

    // User Management
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/users/customers")
    public ResponseEntity<List<User>> getAllCustomers() {
        List<User> customers = userRepository.findByRole(Role.CUSTOMER);
        return ResponseEntity.ok(customers);
    }

    @GetMapping("/users/workers")
    public ResponseEntity<List<User>> getAllWorkers() {
        List<User> workers = userRepository.findByRole(Role.WORKER);
        return ResponseEntity.ok(workers);
    }

    @PutMapping("/users/{userId}/status")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long userId, @RequestParam Boolean isActive) {
        try {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            user.setIsActive(isActive);
            userRepository.save(user);
            
            return ResponseEntity.ok(new MessageResponse("User status updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    // Service Management
    @GetMapping("/services")
    public ResponseEntity<List<Service>> getAllServices() {
        List<Service> services = serviceRepository.findAll();
        return ResponseEntity.ok(services);
    }

    @PostMapping("/services")
    public ResponseEntity<?> createService(@RequestBody Service service) {
        try {
            if (serviceRepository.existsByName(service.getName())) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Service name already exists"));
            }
            
            Service savedService = serviceRepository.save(service);
            return ResponseEntity.ok(savedService);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PutMapping("/services/{serviceId}")
    public ResponseEntity<?> updateService(@PathVariable Long serviceId, @RequestBody Service serviceDetails) {
        try {
            Service service = serviceRepository.findById(serviceId)
                    .orElseThrow(() -> new RuntimeException("Service not found"));
            
            service.setName(serviceDetails.getName());
            service.setDescription(serviceDetails.getDescription());
            service.setIconUrl(serviceDetails.getIconUrl());
            service.setIsActive(serviceDetails.getIsActive());
            
            Service updatedService = serviceRepository.save(service);
            return ResponseEntity.ok(updatedService);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    // Commission Management
    @GetMapping("/commission/rate")
    public ResponseEntity<Map<String, Object>> getCommissionRate() {
        Map<String, Object> response = new HashMap<>();
        response.put("commissionRate", currentCommissionRate);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/commission/settle")
    public ResponseEntity<?> settleCommission(@RequestParam Long workerId, @RequestParam BigDecimal amount) {
        try {
            paymentService.settleCommission(workerId, amount);
            return ResponseEntity.ok(new MessageResponse("Commission settled successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    // Reports
    @GetMapping("/reports/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardData() {
        Map<String, Object> dashboard = new HashMap<>();
        
        // User counts
        dashboard.put("totalCustomers", userRepository.findByRole(Role.CUSTOMER).size());
        dashboard.put("totalWorkers", userRepository.findByRole(Role.WORKER).size());
        dashboard.put("activeWorkers", userRepository.findByRoleAndIsActiveTrue(Role.WORKER).size());
        
        // Booking stats
        LocalDateTime startOfMonth = LocalDateTime.now().withDayOfMonth(1).withHour(0).withMinute(0);
        LocalDateTime endOfMonth = LocalDateTime.now().withDayOfMonth(LocalDateTime.now().toLocalDate().lengthOfMonth()).withHour(23).withMinute(59);
        
        dashboard.put("totalBookings", bookingRepository.count());
        dashboard.put("monthlyBookings", bookingRepository.countBookingsBetweenDates(startOfMonth, endOfMonth));
        
        // Revenue stats
        Double monthlyRevenue = bookingRepository.getTotalRevenueBetweenDates(startOfMonth, endOfMonth);
        Double monthlyCommissions = paymentRepository.getTotalCommissionsBetweenDates(startOfMonth, endOfMonth);
        
        dashboard.put("monthlyRevenue", monthlyRevenue != null ? monthlyRevenue : 0.0);
        dashboard.put("monthlyCommissions", monthlyCommissions != null ? monthlyCommissions : 0.0);
        
        return ResponseEntity.ok(dashboard);
    }

    @GetMapping("/reports/bookings")
    public ResponseEntity<List<Booking>> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAll();
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/reports/payments")
    public ResponseEntity<List<Payment>> getAllPayments() {
        List<Payment> payments = paymentRepository.findAll();
        return ResponseEntity.ok(payments);
    }
}