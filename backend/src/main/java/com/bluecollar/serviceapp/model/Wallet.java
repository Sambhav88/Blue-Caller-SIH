package com.bluecollar.serviceapp.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "wallets")
public class Wallet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "worker_id", nullable = false)
    private User worker;

    @Column(precision = 10, scale = 2)
    private BigDecimal balance = BigDecimal.ZERO;

    @Column(precision = 10, scale = 2)
    private BigDecimal totalEarnings = BigDecimal.ZERO;

    @Column(precision = 10, scale = 2)
    private BigDecimal totalCommissions = BigDecimal.ZERO;

    @Column(precision = 10, scale = 2)
    private BigDecimal pendingCommissions = BigDecimal.ZERO;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    // Constructors
    public Wallet() {}

    public Wallet(User worker) {
        this.worker = worker;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Business methods
    public void addEarnings(BigDecimal amount) {
        this.balance = this.balance.add(amount);
        this.totalEarnings = this.totalEarnings.add(amount);
    }

    public void deductCommission(BigDecimal commissionAmount) {
        this.totalCommissions = this.totalCommissions.add(commissionAmount);
        if (this.balance.compareTo(commissionAmount) >= 0) {
            this.balance = this.balance.subtract(commissionAmount);
        } else {
            this.pendingCommissions = this.pendingCommissions.add(commissionAmount);
        }
    }

    public void addPendingCommission(BigDecimal commissionAmount) {
        this.pendingCommissions = this.pendingCommissions.add(commissionAmount);
    }

    public void settlePendingCommissions(BigDecimal amount) {
        if (this.pendingCommissions.compareTo(amount) >= 0) {
            this.pendingCommissions = this.pendingCommissions.subtract(amount);
            this.totalCommissions = this.totalCommissions.add(amount);
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getWorker() { return worker; }
    public void setWorker(User worker) { this.worker = worker; }

    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }

    public BigDecimal getTotalEarnings() { return totalEarnings; }
    public void setTotalEarnings(BigDecimal totalEarnings) { this.totalEarnings = totalEarnings; }

    public BigDecimal getTotalCommissions() { return totalCommissions; }
    public void setTotalCommissions(BigDecimal totalCommissions) { this.totalCommissions = totalCommissions; }

    public BigDecimal getPendingCommissions() { return pendingCommissions; }
    public void setPendingCommissions(BigDecimal pendingCommissions) { this.pendingCommissions = pendingCommissions; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}