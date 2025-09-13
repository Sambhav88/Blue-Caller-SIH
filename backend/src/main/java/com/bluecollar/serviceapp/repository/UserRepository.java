package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.Role;
import com.bluecollar.serviceapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findByPhoneNumber(String phoneNumber);
    
    Boolean existsByEmail(String email);
    
    Boolean existsByPhoneNumber(String phoneNumber);
    
    List<User> findByRole(Role role);
    
    List<User> findByRoleAndIsActiveTrue(Role role);
    
    @Query("SELECT u FROM User u WHERE u.role = :role AND u.isActive = true " +
           "AND (:latitude IS NULL OR :longitude IS NULL OR " +
           "(6371 * acos(cos(radians(:latitude)) * cos(radians(u.latitude)) * " +
           "cos(radians(u.longitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(u.latitude)))) <= :radiusKm)")
    List<User> findNearbyWorkers(@Param("latitude") Double latitude, 
                                @Param("longitude") Double longitude, 
                                @Param("radiusKm") Double radiusKm, 
                                @Param("role") Role role);
}