package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {
    
    Optional<Service> findByName(String name);
    
    List<Service> findByIsActiveTrue();
    
    Boolean existsByName(String name);
}