# MySQL Database Setup Guide

The application has been configured to use MySQL instead of H2. Follow these steps to set up MySQL for the Blue Collar Service App.

## 📋 Prerequisites

- MySQL Server 8.0+ installed and running
- MySQL Client tools (mysql command)

## 🛠️ Installation Steps

### Windows

1. **Download MySQL Installer**
   - Visit: https://dev.mysql.com/downloads/installer/
   - Download MySQL Installer for Windows
   - Run the installer and choose "Developer Default" setup

2. **During Installation**
   - Set root password to: `password` (or update application.properties)
   - Choose "Use Strong Password Encryption"
   - Start MySQL as Windows Service

3. **Verify Installation**
   ```cmd
   mysql --version
   ```

### Linux (Ubuntu/Debian)

```bash
# Update package index
sudo apt update

# Install MySQL Server
sudo apt install mysql-server

# Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql

# Secure installation (optional)
sudo mysql_secure_installation
```

### Linux (CentOS/RHEL)

```bash
# Install MySQL repository
sudo dnf install mysql-server

# Start MySQL service
sudo systemctl start mysqld
sudo systemctl enable mysqld

# Get temporary password
sudo grep 'temporary password' /var/log/mysqld.log
```

### macOS

```bash
# Using Homebrew
brew install mysql

# Start MySQL service
brew services start mysql

# Or using MacPorts
sudo port install mysql8-server
```

## ⚙️ Database Configuration

### 1. Create Database and User

```sql
-- Connect to MySQL as root
mysql -u root -p

-- Run the setup script
source database/mysql-setup.sql;

-- Or manually create database
CREATE DATABASE IF NOT EXISTS blue_collar_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Exit MySQL
exit;
```

### 2. Alternative: Use Setup Script

```bash
# Windows
mysql -u root -p < database\mysql-setup.sql

# Linux/Mac
mysql -u root -p < database/mysql-setup.sql
```

### 3. Verify Database Creation

```sql
mysql -u root -p
SHOW DATABASES;
USE blue_collar_db;
SHOW TABLES;  -- Should be empty initially
```

## 🔧 Application Configuration

The application is pre-configured with these MySQL settings in `application.properties`:

```properties
# MySQL Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/blue_collar_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=create-drop
```

### Customizing Database Credentials

If you want to use different credentials, update the following in `application.properties`:

```properties
# Change these values as needed
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.url=jdbc:mysql://your_host:3306/your_database_name?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
```

## 🚀 Running the Application

### 1. Start MySQL Service

**Windows:**
```cmd
net start mysql
```

**Linux:**
```bash
sudo systemctl start mysql
```

**macOS:**
```bash
brew services start mysql
```

### 2. Run the Application

```bash
# Windows
start.bat

# Linux/Mac
./start.sh
```

The application will:
1. Connect to MySQL database
2. Auto-create tables using JPA
3. Load mock data for testing

## 🔍 Verification

### Check Database Connection

1. **View Application Logs**
   - Look for "HikariPool-1 - Start completed" in console
   - Should see "MySQL" dialect in Hibernate logs

2. **Verify Tables Created**
   ```sql
   mysql -u root -p
   USE blue_collar_db;
   SHOW TABLES;
   
   -- Should show tables like:
   -- bookings, payments, services, users, wallets, worker_services
   ```

3. **Check Sample Data**
   ```sql
   SELECT COUNT(*) FROM users;      -- Should show 7 users
   SELECT COUNT(*) FROM services;   -- Should show 6 services
   SELECT * FROM users WHERE role = 'ADMIN';  -- Should show admin user
   ```

## 🐛 Troubleshooting

### Common Issues

1. **Connection Refused**
   ```
   Error: Connection refused to localhost:3306
   ```
   - **Solution**: Ensure MySQL service is running
   - **Check**: `sudo systemctl status mysql` (Linux) or Services (Windows)

2. **Access Denied**
   ```
   Error: Access denied for user 'root'@'localhost'
   ```
   - **Solution**: Check username/password in application.properties
   - **Reset**: Use `mysql_secure_installation` or reset root password

3. **Database Not Found**
   ```
   Error: Unknown database 'blue_collar_db'
   ```
   - **Solution**: Run the setup script or create database manually
   - **Auto-create**: The URL parameter `createDatabaseIfNotExist=true` should handle this

4. **SSL Issues**
   ```
   Error: SSL connection required
   ```
   - **Solution**: The URL includes `useSSL=false` which should resolve this
   - **Alternative**: Configure SSL properly or use `?useSSL=false&allowPublicKeyRetrieval=true`

### Performance Tuning

For production use, consider these MySQL settings:

```properties
# Connection Pool Configuration
spring.datasource.hikari.connection-timeout=20000
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5

# Production JPA Settings
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=false
```

## 📊 Database Schema

After running the application, MySQL will contain these tables:

- `users` - All user accounts (customers, workers, admin)
- `services` - Available service categories
- `worker_services` - Worker service offerings with rates
- `bookings` - Service bookings with status tracking
- `payments` - Payment records with commission details
- `wallets` - Worker wallet information

## 🔐 Security Considerations

### Production Setup

1. **Create Dedicated User**
   ```sql
   CREATE USER 'bluecollar_app'@'localhost' IDENTIFIED BY 'secure_password_here';
   GRANT ALL PRIVILEGES ON blue_collar_db.* TO 'bluecollar_app'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Update Application Properties**
   ```properties
   spring.datasource.username=bluecollar_app
   spring.datasource.password=secure_password_here
   ```

3. **Enable SSL**
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/blue_collar_db?useSSL=true&requireSSL=true&serverTimezone=UTC
   ```

## ✅ Success Confirmation

You'll know MySQL is working correctly when:

1. ✅ Application starts without database errors
2. ✅ Mock data loads successfully (check logs)
3. ✅ Login with demo accounts works
4. ✅ Admin dashboard shows user/service data
5. ✅ Tables are visible in MySQL: `SHOW TABLES;`

**The application is now running with persistent MySQL storage instead of in-memory H2!**