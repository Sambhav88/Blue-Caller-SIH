package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.Payment;
import com.bluecollar.serviceapp.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    List<Payment> findByStatus(PaymentStatus status);
    
    @Query("SELECT SUM(p.commissionAmount) FROM Payment p WHERE p.status = 'PAID' " +
           "AND p.createdAt BETWEEN :startDate AND :endDate")
    Double getTotalCommissionsBetweenDates(@Param("startDate") LocalDateTime startDate, 
                                          @Param("endDate") LocalDateTime endDate);
}