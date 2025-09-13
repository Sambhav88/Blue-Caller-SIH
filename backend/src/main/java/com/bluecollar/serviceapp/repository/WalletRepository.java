package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.User;
import com.bluecollar.serviceapp.model.Wallet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WalletRepository extends JpaRepository<Wallet, Long> {
    
    Optional<Wallet> findByWorker(User worker);
}