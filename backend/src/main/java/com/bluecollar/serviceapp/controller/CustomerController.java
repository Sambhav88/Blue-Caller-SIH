package com.bluecollar.serviceapp.controller;

import com.bluecollar.serviceapp.dto.BookingRequest;
import com.bluecollar.serviceapp.dto.BookingResponse;
import com.bluecollar.serviceapp.dto.MessageResponse;
import com.bluecollar.serviceapp.model.PaymentMethod;
import com.bluecollar.serviceapp.repository.BookingRepository;
import com.bluecollar.serviceapp.security.UserPrincipal;
import com.bluecollar.serviceapp.service.BookingService;
import com.bluecollar.serviceapp.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
@PreAuthorize("hasRole('CUSTOMER')")
public class CustomerController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping("/bookings")
    public ResponseEntity<?> createBooking(@Valid @RequestBody BookingRequest bookingRequest,
                                          Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            BookingResponse booking = bookingService.createBooking(bookingRequest, userPrincipal.getId());
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> getMyBookings(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        List<BookingResponse> bookings = bookingService.getCustomerBookings(userPrincipal.getId());
        return ResponseEntity.ok(bookings);
    }

    @PostMapping("/bookings/{bookingId}/payment")
    public ResponseEntity<?> makePayment(@PathVariable Long bookingId,
                                        @RequestParam PaymentMethod paymentMethod,
                                        Authentication authentication) {
        try {
            var booking = bookingRepository.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));

            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            if (!booking.getCustomer().getId().equals(userPrincipal.getId())) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Unauthorized access to booking"));
            }

            booking.setPaymentMethod(paymentMethod);
            bookingRepository.save(booking);

            paymentService.processPayment(booking, paymentMethod);

            return ResponseEntity.ok(new MessageResponse("Payment processed successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PostMapping("/bookings/{bookingId}/rate")
    public ResponseEntity<?> rateBooking(@PathVariable Long bookingId,
                                        @RequestParam Integer rating,
                                        @RequestParam(required = false) String review,
                                        Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            
            var booking = bookingRepository.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));

            if (!booking.getCustomer().getId().equals(userPrincipal.getId())) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Unauthorized access to booking"));
            }

            BookingResponse updatedBooking = bookingService.addRating(bookingId, rating, review);
            return ResponseEntity.ok(updatedBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }
}