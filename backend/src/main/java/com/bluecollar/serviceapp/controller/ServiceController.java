package com.bluecollar.serviceapp.controller;

import com.bluecollar.serviceapp.model.Service;
import com.bluecollar.serviceapp.model.WorkerService;
import com.bluecollar.serviceapp.repository.ServiceRepository;
import com.bluecollar.serviceapp.repository.WorkerServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class ServiceController {

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private WorkerServiceRepository workerServiceRepository;

    @GetMapping
    public ResponseEntity<List<Service>> getAllServices() {
        List<Service> services = serviceRepository.findByIsActiveTrue();
        return ResponseEntity.ok(services);
    }

    @GetMapping("/{serviceId}/workers")
    public ResponseEntity<List<WorkerService>> getWorkersByService(@PathVariable Long serviceId,
                                                                  @RequestParam(required = false) Double latitude,
                                                                  @RequestParam(required = false) Double longitude,
                                                                  @RequestParam(defaultValue = "10.0") Double radius) {
        Service service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found"));

        List<WorkerService> workers;
        if (latitude != null && longitude != null) {
            workers = workerServiceRepository.findAvailableWorkersNearby(latitude, longitude, radius, service);
        } else {
            workers = workerServiceRepository.findByService(service);
        }

        return ResponseEntity.ok(workers);
    }
}