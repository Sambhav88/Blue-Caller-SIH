@echo off
title Blue Collar Service App

echo 🚀 Starting Blue Collar Service App with MySQL...

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java is not installed. Please install Java 17 or higher.
    echo See JAVA_VERSION_FIX.md for detailed instructions.
    pause
    exit /b 1
)

REM Check Java version
for /f "tokens=3" %%g in ('java -version 2^>^&1 ^| findstr /i "version"') do (
    set JAVA_VERSION=%%g
)
echo Using Java version: %JAVA_VERSION%
echo If you encounter Java version errors, see JAVA_VERSION_FIX.md

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 14 or higher.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed
echo.
echo ⚠️  MYSQL SETUP REQUIRED:
echo 1. Install MySQL Server if not already installed
echo 2. Start MySQL service
echo 3. Run: mysql -u root -p < database\mysql-setup.sql
echo 4. Update application.properties with your MySQL credentials if needed
echo.
echo Default MySQL settings:
echo - Database: blue_collar_db
echo - Username: root
echo - Password: password
echo.
echo Press any key to continue or Ctrl+C to setup MySQL first...
pause >nul

REM Start backend
echo 🔧 Starting Backend (Spring Boot)...
cd backend
start "Backend" cmd /c "mvnw.cmd spring-boot:run"
cd ..

REM Wait for backend to start
echo ⏳ Waiting for backend to start...
timeout /t 30 /nobreak >nul

REM Install frontend dependencies if needed
if not exist "frontend\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
)

REM Start frontend
echo 🌐 Starting Frontend (React)...
cd frontend
start "Frontend" cmd /c "npm start"
cd ..

echo ✅ Application started successfully!
echo 🔧 Backend: http://localhost:8080
echo 🌐 Frontend: http://localhost:3000
echo 📊 MySQL Database: blue_collar_db on localhost:3306
echo.
echo Demo Accounts:
echo 👨‍💼 Admin: admin@bluecollar.com / admin123
echo 👤 Customer: john.doe@gmail.com / customer123
echo 👷 Worker: rajesh.plumber@gmail.com / worker123
echo.
echo Press any key to open the application in browser...
pause >nul

start http://localhost:3000

echo Application is running. Close the command windows to stop the services.
pause