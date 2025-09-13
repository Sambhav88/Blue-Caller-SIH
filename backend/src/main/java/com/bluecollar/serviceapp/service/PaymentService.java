package com.bluecollar.serviceapp.service;

import com.bluecollar.serviceapp.model.*;
import com.bluecollar.serviceapp.repository.PaymentRepository;
import com.bluecollar.serviceapp.repository.WalletRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@Transactional
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private WalletRepository walletRepository;

    public Payment processPayment(Booking booking, PaymentMethod paymentMethod) {
        Payment payment = new Payment(booking, booking.getAmount(), paymentMethod);
        payment.setCommissionAmount(booking.getCommissionAmount());
        
        BigDecimal workerAmount = booking.getAmount().subtract(booking.getCommissionAmount());
        payment.setWorkerAmount(workerAmount);

        if (paymentMethod == PaymentMethod.ONLINE) {
            // Mock online payment processing
            payment.setTransactionId("TXN_" + UUID.randomUUID().toString().substring(0, 8));
            payment.setStatus(PaymentStatus.PAID);
            payment.setPaymentGatewayResponse("Payment successful");

            // Add to worker wallet immediately
            if (booking.getWorker() != null) {
                Wallet wallet = walletRepository.findByWorker(booking.getWorker())
                        .orElseThrow(() -> new RuntimeException("Worker wallet not found"));
                wallet.addEarnings(workerAmount);
                wallet.deductCommission(booking.getCommissionAmount());
                walletRepository.save(wallet);
            }
        } else {
            // Cash or UPI - mark commission as pending
            payment.setStatus(PaymentStatus.PAID);
            
            if (booking.getWorker() != null) {
                Wallet wallet = walletRepository.findByWorker(booking.getWorker())
                        .orElseThrow(() -> new RuntimeException("Worker wallet not found"));
                wallet.addEarnings(booking.getAmount()); // Full amount to worker
                wallet.addPendingCommission(booking.getCommissionAmount()); // Commission pending
                walletRepository.save(wallet);
            }
        }

        return paymentRepository.save(payment);
    }

    public void settleCommission(Long workerId, BigDecimal amount) {
        Wallet wallet = walletRepository.findByWorker(
                new User() {{ setId(workerId); }}
        ).orElseThrow(() -> new RuntimeException("Worker wallet not found"));

        wallet.settlePendingCommissions(amount);
        walletRepository.save(wallet);
    }
}