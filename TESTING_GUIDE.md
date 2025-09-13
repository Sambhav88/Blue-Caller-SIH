# Blue Collar Service App - Testing Guide

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 14 or higher
- **MySQL 8.0 or higher** (See [MYSQL_SETUP.md](MYSQL_SETUP.md))
- Git (optional)

### Running the Application

#### Option 1: Using Startup Scripts (Recommended)
**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

#### Option 2: Manual Start

**Backend:**
```bash
cd backend
./mvnw spring-boot:run  # Linux/Mac
mvnw.cmd spring-boot:run  # Windows
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### Access URLs
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **MySQL Database:** blue_collar_db on localhost:3306
  - Connect with: `mysql -u root -p`
  - Database: `blue_collar_db`
  - Default password: `password`

---

## 👥 Demo Accounts

### Admin Account
- **Email:** admin@bluecollar.com
- **Password:** admin123
- **Features:** User management, service management, reports, commission settings

### Customer Account
- **Email:** john.doe@gmail.com
- **Password:** customer123
- **Features:** Browse services, book workers, make payments, rate services

### Worker Account
- **Email:** rajesh.plumber@gmail.com
- **Password:** worker123
- **Features:** Accept/reject jobs, view earnings, wallet management

### Alternative Worker Account
- **Email:** suresh.electrician@gmail.com
- **Password:** worker123

---

## 🧪 Testing Scenarios

### 1. Admin Dashboard Testing

#### Login as Admin
1. Go to http://localhost:3000
2. Login with admin credentials
3. Verify admin dashboard loads

#### User Management
1. Navigate to "Users" section
2. View customers and workers tabs
3. Test activate/deactivate user functionality

#### Service Management
1. Navigate to "Services" section
2. Create a new service
3. Edit existing service
4. View service list

#### Reports
1. Navigate to "Reports" section
2. View dashboard statistics
3. Check bookings and payments tables

### 2. Customer Flow Testing

#### Registration & Login
1. Register a new customer account
2. Login with customer credentials
3. Verify customer dashboard

#### Service Booking (Mock Test)
1. Browse available services
2. View customer dashboard
3. Check service listings

### 3. Worker Flow Testing

#### Login as Worker
1. Login with worker credentials
2. Verify worker dashboard loads
3. Check wallet information

#### Job Management (Mock Test)
1. View available jobs
2. Check wallet summary
3. View earnings breakdown

### 4. API Testing

#### Authentication Endpoints
```bash
# Register Customer
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "Customer",
    "email": "test@customer.com",
    "phoneNumber": "9999999998",
    "password": "password123",
    "role": "CUSTOMER",
    "address": "Test Address",
    "latitude": 19.0760,
    "longitude": 72.8777
  }'

# Login
curl -X POST http://localhost:8080/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@bluecollar.com",
    "password": "admin123"
  }'
```

#### Service Endpoints
```bash
# Get all services
curl -X GET http://localhost:8080/api/services

# Get workers for a service
curl -X GET "http://localhost:8080/api/services/1/workers?latitude=19.0760&longitude=72.8777&radius=10"
```

#### Admin Endpoints (with JWT token)
```bash
# Get dashboard data
curl -X GET http://localhost:8080/api/admin/reports/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Get all users
curl -X GET http://localhost:8080/api/admin/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🔧 Technical Implementation Details

### Backend Architecture
- **Framework:** Spring Boot 3.2.0
- **Database:** MySQL 8.0+
- **Security:** JWT-based authentication
- **ORM:** JPA/Hibernate

### Key Features Implemented
- ✅ JWT Authentication & Authorization
- ✅ Role-based access control (Admin, Customer, Worker)
- ✅ User management
- ✅ Service management
- ✅ Booking system with status tracking
- ✅ Payment processing simulation
- ✅ Commission calculation and wallet management
- ✅ Location-based worker search
- ✅ Rating and review system
- ✅ Admin dashboard with analytics

### API Endpoints Summary

#### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

#### Public
- `GET /api/services` - Get all services
- `GET /api/services/{id}/workers` - Get workers by service

#### Customer (CUSTOMER role required)
- `POST /api/customer/bookings` - Create booking
- `GET /api/customer/bookings` - Get customer bookings
- `POST /api/customer/bookings/{id}/payment` - Make payment
- `POST /api/customer/bookings/{id}/rate` - Rate booking

#### Worker (WORKER role required)
- `GET /api/worker/bookings/nearby` - Get nearby jobs
- `GET /api/worker/bookings` - Get worker bookings
- `POST /api/worker/bookings/{id}/accept` - Accept booking
- `POST /api/worker/bookings/{id}/reject` - Reject booking
- `POST /api/worker/bookings/{id}/complete` - Complete booking
- `GET /api/worker/wallet` - Get wallet details

#### Admin (ADMIN role required)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/customers` - Get customers
- `GET /api/admin/users/workers` - Get workers
- `PUT /api/admin/users/{id}/status` - Update user status
- `GET /api/admin/services` - Get all services
- `POST /api/admin/services` - Create service
- `PUT /api/admin/services/{id}` - Update service
- `GET /api/admin/reports/dashboard` - Get dashboard data
- `GET /api/admin/reports/bookings` - Get all bookings
- `GET /api/admin/reports/payments` - Get all payments

---

## 🐛 Known Limitations

1. **Mock Implementation:** This is a prototype, so actual payment processing and real-time notifications are simulated
2. **Location Services:** GPS coordinates are manually entered, no real GPS integration
3. **File Uploads:** No image upload functionality for user profiles or service images
4. **Push Notifications:** No real-time notifications for job updates
5. **Chat System:** No in-app messaging between customers and workers

---

## 🔄 Database Schema

The application creates the following tables automatically:
- `users` - Store all users (customers, workers, admin)
- `services` - Available services (plumbing, electrical, etc.)
- `worker_services` - Worker service offerings with rates
- `bookings` - Service bookings with status tracking
- `payments` - Payment records with commission tracking
- `wallets` - Worker wallet information

To view tables in MySQL:
```sql
mysql -u root -p
USE blue_collar_db;
SHOW TABLES;
SELECT COUNT(*) FROM users;  -- Should show 7 users
```

---

## 🎯 Next Steps for Production

1. **Database Migration:** Switch from H2 to PostgreSQL/MySQL
2. **Payment Integration:** Integrate real payment gateways (Razorpay/Stripe)
3. **Mobile Apps:** Develop native mobile applications
4. **Real-time Features:** Add WebSocket for live updates
5. **File Storage:** Implement image upload for profiles and services
6. **Advanced Analytics:** Add detailed reporting and analytics
7. **Notification System:** Implement push notifications
8. **Performance Optimization:** Add caching and optimization
9. **Security Enhancements:** Add rate limiting, input validation
10. **DevOps:** Add CI/CD pipeline and deployment configuration

---

## 📞 Support

For any issues or questions, check the console logs:
- Backend logs: Check the terminal where Spring Boot is running
- Frontend logs: Check browser developer console
- Database: Access H2 console for data verification