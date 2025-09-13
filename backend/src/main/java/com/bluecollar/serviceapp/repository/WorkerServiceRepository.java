package com.bluecollar.serviceapp.repository;

import com.bluecollar.serviceapp.model.Service;
import com.bluecollar.serviceapp.model.User;
import com.bluecollar.serviceapp.model.WorkerService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WorkerServiceRepository extends JpaRepository<WorkerService, Long> {
    
    List<WorkerService> findByWorker(User worker);
    
    List<WorkerService> findByService(Service service);
    
    Optional<WorkerService> findByWorkerAndService(User worker, Service service);
    
    @Query("SELECT ws FROM WorkerService ws WHERE ws.service = :service AND ws.isAvailable = true " +
           "AND (:latitude IS NULL OR :longitude IS NULL OR " +
           "(6371 * acos(cos(radians(:latitude)) * cos(radians(ws.worker.latitude)) * " +
           "cos(radians(ws.worker.longitude) - radians(:longitude)) + " +
           "sin(radians(:latitude)) * sin(radians(ws.worker.latitude)))) <= :radiusKm)")
    List<WorkerService> findAvailableWorkersNearby(@Param("latitude") Double latitude, 
                                                  @Param("longitude") Double longitude, 
                                                  @Param("radiusKm") Double radiusKm, 
                                                  @Param("service") Service service);
}