package com.bluecollar.serviceapp.controller;

import com.bluecollar.serviceapp.dto.BookingResponse;
import com.bluecollar.serviceapp.dto.MessageResponse;
import com.bluecollar.serviceapp.model.BookingStatus;
import com.bluecollar.serviceapp.model.Wallet;
import com.bluecollar.serviceapp.repository.BookingRepository;
import com.bluecollar.serviceapp.repository.WalletRepository;
import com.bluecollar.serviceapp.security.UserPrincipal;
import com.bluecollar.serviceapp.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/worker")
@PreAuthorize("hasRole('WORKER')")
public class WorkerController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private WalletRepository walletRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @GetMapping("/bookings/nearby")
    public ResponseEntity<List<BookingResponse>> getNearbyBookings(@RequestParam(defaultValue = "10.0") Double radius,
                                                                  Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        List<BookingResponse> bookings = bookingService.getPendingBookingsNearWorker(userPrincipal.getId(), radius);
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<BookingResponse>> getMyBookings(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        List<BookingResponse> bookings = bookingService.getWorkerBookings(userPrincipal.getId());
        return ResponseEntity.ok(bookings);
    }

    @PostMapping("/bookings/{bookingId}/accept")
    public ResponseEntity<?> acceptBooking(@PathVariable Long bookingId,
                                          Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            BookingResponse booking = bookingService.acceptBooking(bookingId, userPrincipal.getId());
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PostMapping("/bookings/{bookingId}/reject")
    public ResponseEntity<?> rejectBooking(@PathVariable Long bookingId,
                                          Authentication authentication) {
        try {
            var booking = bookingRepository.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));

            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            
            BookingResponse updatedBooking = bookingService.updateBookingStatus(bookingId, BookingStatus.REJECTED);
            return ResponseEntity.ok(updatedBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @PostMapping("/bookings/{bookingId}/complete")
    public ResponseEntity<?> completeBooking(@PathVariable Long bookingId,
                                            Authentication authentication) {
        try {
            var booking = bookingRepository.findById(bookingId)
                    .orElseThrow(() -> new RuntimeException("Booking not found"));

            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            
            if (!booking.getWorker().getId().equals(userPrincipal.getId())) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Unauthorized access to booking"));
            }

            BookingResponse updatedBooking = bookingService.updateBookingStatus(bookingId, BookingStatus.COMPLETED);
            return ResponseEntity.ok(updatedBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }

    @GetMapping("/wallet")
    public ResponseEntity<?> getWallet(Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            
            Wallet wallet = walletRepository.findByWorker(
                    new com.bluecollar.serviceapp.model.User() {{ setId(userPrincipal.getId()); }}
            ).orElseThrow(() -> new RuntimeException("Wallet not found"));

            return ResponseEntity.ok(wallet);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: " + e.getMessage()));
        }
    }
}