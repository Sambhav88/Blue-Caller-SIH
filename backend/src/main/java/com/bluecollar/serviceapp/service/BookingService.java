package com.bluecollar.serviceapp.service;

import com.bluecollar.serviceapp.dto.BookingRequest;
import com.bluecollar.serviceapp.dto.BookingResponse;
import com.bluecollar.serviceapp.model.*;
import com.bluecollar.serviceapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private WorkerServiceRepository workerServiceRepository;

    @Autowired
    private PaymentService paymentService;

    @Value("${app.commission.default-rate}")
    private Double defaultCommissionRate;

    public BookingResponse createBooking(BookingRequest request, Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        com.bluecollar.serviceapp.model.Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service not found"));

        Booking booking = new Booking(customer, service, request.getCustomerAddress(), request.getDescription());
        booking.setCustomerLatitude(request.getCustomerLatitude());
        booking.setCustomerLongitude(request.getCustomerLongitude());
        booking.setScheduledAt(request.getScheduledAt());
        booking.setAmount(request.getEstimatedAmount());
        
        if (booking.getAmount() != null) {
            BigDecimal commissionAmount = booking.getAmount()
                    .multiply(BigDecimal.valueOf(defaultCommissionRate / 100));
            booking.setCommissionAmount(commissionAmount);
        }

        booking = bookingRepository.save(booking);
        return convertToResponse(booking);
    }

    public BookingResponse acceptBooking(Long bookingId, Long workerId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        User worker = userRepository.findById(workerId)
                .orElseThrow(() -> new RuntimeException("Worker not found"));

        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new RuntimeException("Booking is not available for acceptance");
        }

        booking.setWorker(worker);
        booking.setStatus(BookingStatus.ACCEPTED);
        booking = bookingRepository.save(booking);

        return convertToResponse(booking);
    }

    public BookingResponse updateBookingStatus(Long bookingId, BookingStatus status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus(status);
        if (status == BookingStatus.COMPLETED) {
            booking.setCompletedAt(LocalDateTime.now());
        }

        booking = bookingRepository.save(booking);
        return convertToResponse(booking);
    }

    public BookingResponse addRating(Long bookingId, Integer rating, String review) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getStatus() != BookingStatus.COMPLETED) {
            throw new RuntimeException("Can only rate completed bookings");
        }

        booking.setCustomerRating(rating);
        booking.setCustomerReview(review);

        // Update worker's overall rating
        if (booking.getWorker() != null) {
            User worker = booking.getWorker();
            if (worker.getTotalRatings() == 0) {
                worker.setRating(rating.doubleValue());
                worker.setTotalRatings(1);
            } else {
                double newRating = (worker.getRating() * worker.getTotalRatings() + rating) / (worker.getTotalRatings() + 1);
                worker.setRating(newRating);
                worker.setTotalRatings(worker.getTotalRatings() + 1);
            }
            userRepository.save(worker);
        }

        booking = bookingRepository.save(booking);
        return convertToResponse(booking);
    }

    public List<BookingResponse> getCustomerBookings(Long customerId) {
        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        return bookingRepository.findByCustomerOrderByCreatedAtDesc(customer)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<BookingResponse> getWorkerBookings(Long workerId) {
        User worker = userRepository.findById(workerId)
                .orElseThrow(() -> new RuntimeException("Worker not found"));

        return bookingRepository.findByWorkerOrderByCreatedAtDesc(worker)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<BookingResponse> getPendingBookingsNearWorker(Long workerId, Double radiusKm) {
        User worker = userRepository.findById(workerId)
                .orElseThrow(() -> new RuntimeException("Worker not found"));

        List<WorkerService> workerServices = workerServiceRepository.findByWorker(worker);
        
        return workerServices.stream()
                .flatMap(ws -> bookingRepository.findNearbyBookings(
                        worker.getLatitude(), 
                        worker.getLongitude(), 
                        radiusKm, 
                        BookingStatus.PENDING, 
                        ws.getService()).stream())
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private BookingResponse convertToResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        response.setCustomerId(booking.getCustomer().getId());
        response.setCustomerName(booking.getCustomer().getFullName());
        response.setCustomerPhone(booking.getCustomer().getPhoneNumber());
        
        if (booking.getWorker() != null) {
            response.setWorkerId(booking.getWorker().getId());
            response.setWorkerName(booking.getWorker().getFullName());
            response.setWorkerPhone(booking.getWorker().getPhoneNumber());
        }
        
        response.setServiceId(booking.getService().getId());
        response.setServiceName(booking.getService().getName());
        response.setStatus(booking.getStatus());
        response.setAmount(booking.getAmount());
        response.setCommissionAmount(booking.getCommissionAmount());
        response.setPaymentMethod(booking.getPaymentMethod());
        response.setPaymentStatus(booking.getPaymentStatus());
        response.setCustomerAddress(booking.getCustomerAddress());
        response.setCustomerLatitude(booking.getCustomerLatitude());
        response.setCustomerLongitude(booking.getCustomerLongitude());
        response.setDescription(booking.getDescription());
        response.setScheduledAt(booking.getScheduledAt());
        response.setCreatedAt(booking.getCreatedAt());
        response.setUpdatedAt(booking.getUpdatedAt());
        response.setCompletedAt(booking.getCompletedAt());
        response.setCustomerRating(booking.getCustomerRating());
        response.setCustomerReview(booking.getCustomerReview());
        
        return response;
    }
}