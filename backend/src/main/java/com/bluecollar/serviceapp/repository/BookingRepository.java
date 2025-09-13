package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    List<Booking> findByCustomer(User customer);
    
    List<Booking> findByWorker(User worker);
    
    List<Booking> findByStatus(BookingStatus status);
    
    List<Booking> findByCustomerOrderByCreatedAtDesc(User customer);
    
    List<Booking> findByWorkerOrderByCreatedAtDesc(User worker);
    
    @Query("SELECT b FROM Booking b WHERE b.status = :status AND b.service = :service " +
           "AND (:latitude IS NULL OR :longitude IS NULL OR " +
           "(6371 * acos(cos(radians(:latitude)) * cos(radians(b.customerLatitude)) * " +
           "cos(radians(b.customerLongitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(b.customerLatitude)))) <= :radiusKm)")
    List<Booking> findNearbyBookings(@Param("latitude") Double latitude, 
                                   @Param("longitude") Double longitude, 
                                   @Param("radiusKm") Double radiusKm, 
                                   @Param("status") BookingStatus status,
                                   @Param("service") Service service);
    
    @Query("SELECT COUNT(b) FROM Booking b WHERE b.createdAt BETWEEN :startDate AND :endDate")
    Long countBookingsBetweenDates(@Param("startDate") LocalDateTime startDate, 
                                  @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT SUM(b.amount) FROM Booking b WHERE b.status = 'COMPLETED' " +
           "AND b.createdAt BETWEEN :startDate AND :endDate")
    Double getTotalRevenueBetweenDates(@Param("startDate") LocalDateTime startDate, 
                                      @Param("endDate") LocalDateTime endDate);
}