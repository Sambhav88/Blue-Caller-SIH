package com.bluecollar.serviceapp.config;

import com.bluecollar.serviceapp.model.*;
import com.bluecollar.serviceapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private WorkerServiceRepository workerServiceRepository;

    @Autowired
    private WalletRepository walletRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        initializeServices();
        initializeUsers();
        initializeWorkerServices();
    }

    private void initializeServices() {
        if (serviceRepository.count() == 0) {
            Service plumbing = new Service("Plumbing", "Professional plumbing services including repairs, installations, and maintenance");
            plumbing.setIconUrl("🔧");
            serviceRepository.save(plumbing);

            Service electrical = new Service("Electrical", "Licensed electrical services for homes and businesses");
            electrical.setIconUrl("⚡");
            serviceRepository.save(electrical);

            Service carpentry = new Service("Carpentry", "Custom woodwork, furniture repair, and construction services");
            carpentry.setIconUrl("🔨");
            serviceRepository.save(carpentry);

            Service painting = new Service("Painting", "Interior and exterior painting services");
            painting.setIconUrl("🎨");
            serviceRepository.save(painting);

            Service cleaning = new Service("Cleaning", "Professional cleaning services for homes and offices");
            cleaning.setIconUrl("🧹");
            serviceRepository.save(cleaning);

            Service appliance = new Service("Appliance Repair", "Repair and maintenance of home appliances");
            appliance.setIconUrl("🔧");
            serviceRepository.save(appliance);

            System.out.println("Services initialized successfully");
        }
    }

    private void initializeUsers() {
        if (userRepository.count() == 0) {
            // Create Admin
            User admin = new User("Admin", "User", "admin@bluecollar.com", "9999999999", 
                    passwordEncoder.encode("admin123"), Role.ADMIN);
            userRepository.save(admin);

            // Create Customers
            User customer1 = new User("John", "Doe", "john.doe@gmail.com", "9876543210", 
                    passwordEncoder.encode("customer123"), Role.CUSTOMER);
            customer1.setAddress("123 Main Street, Mumbai");
            customer1.setLatitude(19.0760);
            customer1.setLongitude(72.8777);
            userRepository.save(customer1);

            User customer2 = new User("Jane", "Smith", "jane.smith@gmail.com", "9876543211", 
                    passwordEncoder.encode("customer123"), Role.CUSTOMER);
            customer2.setAddress("456 Park Avenue, Mumbai");
            customer2.setLatitude(19.0896);
            customer2.setLongitude(72.8656);
            userRepository.save(customer2);

            // Create Workers
            User worker1 = new User("Rajesh", "Kumar", "rajesh.plumber@gmail.com", "9876543220", 
                    passwordEncoder.encode("worker123"), Role.WORKER);
            worker1.setAddress("789 Worker Colony, Mumbai");
            worker1.setLatitude(19.0825);
            worker1.setLongitude(72.8811);
            worker1.setRating(4.5);
            worker1.setTotalRatings(25);
            userRepository.save(worker1);

            User worker2 = new User("Suresh", "Patel", "suresh.electrician@gmail.com", "9876543221", 
                    passwordEncoder.encode("worker123"), Role.WORKER);
            worker2.setAddress("321 Service Lane, Mumbai");
            worker2.setLatitude(19.0728);
            worker2.setLongitude(72.8826);
            worker2.setRating(4.2);
            worker2.setTotalRatings(18);
            userRepository.save(worker2);

            User worker3 = new User("Amit", "Sharma", "amit.carpenter@gmail.com", "9876543222", 
                    passwordEncoder.encode("worker123"), Role.WORKER);
            worker3.setAddress("654 Craft Street, Mumbai");
            worker3.setLatitude(19.0892);
            worker3.setLongitude(72.8702);
            worker3.setRating(4.8);
            worker3.setTotalRatings(42);
            userRepository.save(worker3);

            User worker4 = new User("Deepak", "Singh", "deepak.painter@gmail.com", "9876543223", 
                    passwordEncoder.encode("worker123"), Role.WORKER);
            worker4.setAddress("987 Color Colony, Mumbai");
            worker4.setLatitude(19.0759);
            worker4.setLongitude(72.8773);
            worker4.setRating(4.0);
            worker4.setTotalRatings(15);
            userRepository.save(worker4);

            // Create wallets for workers
            for (User worker : userRepository.findByRole(Role.WORKER)) {
                Wallet wallet = new Wallet(worker);
                wallet.setBalance(BigDecimal.valueOf(1500.00));
                wallet.setTotalEarnings(BigDecimal.valueOf(15000.00));
                wallet.setTotalCommissions(BigDecimal.valueOf(3000.00));
                wallet.setPendingCommissions(BigDecimal.valueOf(500.00));
                walletRepository.save(wallet);
            }

            System.out.println("Users and wallets initialized successfully");
        }
    }

    private void initializeWorkerServices() {
        if (workerServiceRepository.count() == 0) {
            Service plumbing = serviceRepository.findByName("Plumbing").orElse(null);
            Service electrical = serviceRepository.findByName("Electrical").orElse(null);
            Service carpentry = serviceRepository.findByName("Carpentry").orElse(null);
            Service painting = serviceRepository.findByName("Painting").orElse(null);

            User rajesh = userRepository.findByEmail("rajesh.plumber@gmail.com").orElse(null);
            User suresh = userRepository.findByEmail("suresh.electrician@gmail.com").orElse(null);
            User amit = userRepository.findByEmail("amit.carpenter@gmail.com").orElse(null);
            User deepak = userRepository.findByEmail("deepak.painter@gmail.com").orElse(null);

            if (plumbing != null && rajesh != null) {
                WorkerService ws1 = new WorkerService(rajesh, plumbing, BigDecimal.valueOf(500.00));
                ws1.setDescription("Expert plumber with 10+ years experience");
                workerServiceRepository.save(ws1);
            }

            if (electrical != null && suresh != null) {
                WorkerService ws2 = new WorkerService(suresh, electrical, BigDecimal.valueOf(600.00));
                ws2.setDescription("Licensed electrician specializing in home wiring");
                workerServiceRepository.save(ws2);
            }

            if (carpentry != null && amit != null) {
                WorkerService ws3 = new WorkerService(amit, carpentry, BigDecimal.valueOf(700.00));
                ws3.setDescription("Custom furniture and woodwork specialist");
                workerServiceRepository.save(ws3);
            }

            if (painting != null && deepak != null) {
                WorkerService ws4 = new WorkerService(deepak, painting, BigDecimal.valueOf(400.00));
                ws4.setDescription("Interior and exterior painting expert");
                workerServiceRepository.save(ws4);
            }

            // Add some workers with multiple services
            if (electrical != null && rajesh != null) {
                WorkerService ws5 = new WorkerService(rajesh, electrical, BigDecimal.valueOf(550.00));
                ws5.setDescription("Basic electrical repairs and installations");
                workerServiceRepository.save(ws5);
            }

            System.out.println("Worker services initialized successfully");
        }
    }
}