-- MySQL Database Setup for Blue Collar Service App
-- Run this script to create the database and user

-- Create database
CREATE DATABASE IF NOT EXISTS blue_collar_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Create user (optional, you can use root)
-- CREATE USER IF NOT EXISTS 'bluecollar_user'@'localhost' IDENTIFIED BY 'password123';
-- GRANT ALL PRIVILEGES ON blue_collar_db.* TO 'bluecollar_user'@'localhost';
-- FLUSH PRIVILEGES;

-- Use the database
USE blue_collar_db;

-- Show that database is ready
SELECT 'MySQL Database setup completed successfully!' AS status;