#!/bin/bash

echo "🚀 Starting Blue Collar Service App with MySQL..."

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14 or higher."
    exit 1
fi

echo "✅ Prerequisites check passed"
echo ""
echo "⚠️  MYSQL SETUP REQUIRED:"
echo "1. Install MySQL Server if not already installed"
echo "2. Start MySQL service: sudo systemctl start mysql" 
echo "3. Run: mysql -u root -p < database/mysql-setup.sql"
echo "4. Update application.properties with your MySQL credentials if needed"
echo ""
echo "Default MySQL settings:"
echo "- Database: blue_collar_db"
echo "- Username: root"
echo "- Password: password"
echo ""
echo "Press Enter to continue or Ctrl+C to setup MySQL first..."
read

# Start backend
echo "🔧 Starting Backend (Spring Boot)..."
cd backend
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    ./mvnw.cmd spring-boot:run &
else
    ./mvnw spring-boot:run &
fi
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 30

# Install frontend dependencies if needed
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
fi

# Start frontend
echo "🌐 Starting Frontend (React)..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo "✅ Application started successfully!"
echo "🔧 Backend: http://localhost:8080"
echo "🌐 Frontend: http://localhost:3000"
echo "📊 MySQL Database: blue_collar_db on localhost:3306"
echo ""
echo "Demo Accounts:"
echo "👨‍💼 Admin: admin@bluecollar.com / admin123"
echo "👤 Customer: john.doe@gmail.com / customer123"
echo "👷 Worker: rajesh.plumber@gmail.com / worker123"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for interrupt
trap 'echo "🛑 Stopping services..."; kill $BACKEND_PID $FRONTEND_PID; exit' INT
wait