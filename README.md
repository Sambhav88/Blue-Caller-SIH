# Blue-Collar Service App

A comprehensive web application prototype for connecting customers with blue-collar workers (plumbers, electricians, etc.). Built as a complete full-stack solution with Spring Boot backend and React frontend.

## 🚀 Quick Start

### Prerequisites
- **Java 17+** (See [JAVA_VERSION_FIX.md](JAVA_VERSION_FIX.md) if you encounter version issues)
- Node.js 14+
- **MySQL 8.0+** (See [MYSQL_SETUP.md](MYSQL_SETUP.md) for installation)

### Database Setup
```bash
# Install and start MySQL, then run:
mysql -u root -p < database/mysql-setup.sql
```

### Application Startup

### Windows Users
```bash
start.bat
```

### Linux/Mac Users
```bash
chmod +x start.sh
./start.sh
```

### Manual Setup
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

## 📱 Access Points

- **Web Application:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **MySQL Database:** blue_collar_db on localhost:3306

## 👥 Demo Accounts

| Role | Email | Password | Features |
|------|-------|----------|---------|
| Admin | admin@bluecollar.com | admin123 | User management, Analytics, Commission settings |
| Customer | john.doe@gmail.com | customer123 | Book services, Make payments, Rate workers |
| Worker | rajesh.plumber@gmail.com | worker123 | Accept jobs, View earnings, Wallet management |

## 🗺️ Project Structure

```
SIH/
├── backend/                     # Spring Boot REST API
│   ├── src/main/java/
│   │   └── com/bluecollar/serviceapp/
│   │       ├── controller/      # REST Controllers
│   │       ├── model/          # JPA Entities
│   │       ├── repository/     # Data Repositories
│   │       ├── service/        # Business Logic
│   │       ├── security/       # JWT Security
│   │       └── dto/           # Data Transfer Objects
│   └── src/main/resources/
│       └── application.properties
├── frontend/                   # React Web Application
│   ├── src/
│   │   ├── components/        # React Components
│   │   │   ├── Admin/        # Admin Dashboard
│   │   │   ├── Customer/     # Customer Interface
│   │   │   └── Worker/       # Worker Interface
│   │   ├── contexts/         # React Contexts
│   │   └── services/         # API Services
│   └── public/
├── database/                  # MySQL setup scripts
│   └── mysql-setup.sql       # Database initialization
├── start.bat                  # Windows startup script
├── start.sh                   # Linux/Mac startup script
├── MYSQL_SETUP.md            # MySQL installation guide
├── TESTING_GUIDE.md          # Comprehensive testing guide
└── README.md                 # This file
```

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.0 (Java 17)
- **Database**: MySQL 8.0+
- **Security**: Spring Security + JWT
- **ORM**: JPA/Hibernate
- **Build Tool**: Maven

### Frontend
- **Framework**: React 18
- **UI Library**: React Bootstrap 5
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Build Tool**: Create React App

## ✨ Features Implemented

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Customer, Worker)
- Secure password encryption
- Token-based session management

### 👤 Customer Features
- User registration and login
- Browse available services
- Location-based worker search
- Service booking with scheduling
- Multiple payment options (Online/Cash/UPI)
- Booking history and management
- Worker rating and review system

### 👷 Worker Features
- Worker registration with service specialization
- Job request acceptance/rejection
- Earnings dashboard with detailed breakdown
- Wallet management with commission tracking
- Location-based job matching
- Service rate configuration

### 👨‍💼 Admin Features
- Comprehensive user management
- Service catalog management
- Real-time analytics dashboard
- Commission rate configuration (default 20%)
- Booking and payment reports
- User activation/deactivation

### 💰 Payment & Commission System
- **Online Payment**: Automatic commission deduction
- **Cash/UPI Payment**: Commission marked as pending for later settlement
- Wallet balance tracking for workers
- Commission settlement functionality
- Payment history and transaction tracking

### 📍 Location Services
- Geographic coordinate support
- Distance-based worker search
- Location-aware job matching
- Radius-based service filtering

## 🗄️ Database Schema

The application automatically creates these tables:
- **users**: All user accounts (customers, workers, admin)
- **services**: Available service categories
- **worker_services**: Worker service offerings with rates
- **bookings**: Service bookings with status tracking
- **payments**: Payment records with commission details
- **wallets**: Worker financial information

## 📊 Sample Data

The application includes comprehensive mock data:
- 1 Admin account
- 2 Customer accounts
- 4 Worker accounts with different specializations
- 6 Service categories (Plumbing, Electrical, Carpentry, etc.)
- Pre-configured worker services with rates
- Sample wallet data for workers

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

### Public
- `GET /api/services` - Get all services
- `GET /api/services/{id}/workers` - Get workers by service

### Customer APIs (Requires CUSTOMER role)
- `POST /api/customer/bookings` - Create booking
- `GET /api/customer/bookings` - Get customer bookings
- `POST /api/customer/bookings/{id}/payment` - Process payment
- `POST /api/customer/bookings/{id}/rate` - Rate service

### Worker APIs (Requires WORKER role)
- `GET /api/worker/bookings/nearby` - Get nearby jobs
- `GET /api/worker/bookings` - Get worker bookings
- `POST /api/worker/bookings/{id}/accept` - Accept job
- `POST /api/worker/bookings/{id}/complete` - Complete job
- `GET /api/worker/wallet` - Get wallet details

### Admin APIs (Requires ADMIN role)
- `GET /api/admin/users` - User management
- `GET /api/admin/services` - Service management
- `GET /api/admin/reports/dashboard` - Analytics data
- `POST /api/admin/commission/settle` - Commission settlement

## 🧪 Testing

See [TESTING_GUIDE.md](TESTING_GUIDE.md) for comprehensive testing instructions.

## 🚧 Production Considerations

This is a prototype. For production deployment:

1. **Security**: Add rate limiting, input validation, HTTPS
2. **Payment**: Integrate real payment gateways
3. **Scalability**: Add caching, load balancing
4. **Mobile**: Develop native mobile applications
5. **Real-time**: Add WebSocket for live notifications
6. **File Storage**: Implement image upload capabilities
7. **DevOps**: Add CI/CD pipeline and containerization
8. **Database Optimization**: Add indexing, connection pooling tuning

## 📝 License

This project is a prototype developed for demonstration purposes.

## 🤝 Contributing

This is a prototype project. For any questions or suggestions, please refer to the testing guide or check the application logs.