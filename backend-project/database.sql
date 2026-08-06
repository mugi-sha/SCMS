-- ============================================
-- SUPPLY CHAIN MANAGEMENT SYSTEM (SCMS)
-- Database Setup Script
-- ============================================

CREATE DATABASE IF NOT EXISTS SCMS;
USE SCMS;

-- ============================================
-- TABLE: Supplier
-- ============================================
CREATE TABLE IF NOT EXISTS Supplier (
  supplierCode VARCHAR(20) PRIMARY KEY,
  supplierName VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  address VARCHAR(200),
  email VARCHAR(100)
);

-- ============================================
-- TABLE: Shipment
-- ============================================
CREATE TABLE IF NOT EXISTS Shipment (
  shipmentNumber VARCHAR(20) PRIMARY KEY,
  shipmentDate DATE NOT NULL,
  shipmentStatus ENUM('Pending', 'In Transit', 'Delivered', 'Cancelled') DEFAULT 'Pending',
  destination VARCHAR(200),
  supplierCode VARCHAR(20),
  FOREIGN KEY (supplierCode) REFERENCES Supplier(supplierCode) ON DELETE SET NULL ON UPDATE CASCADE
);

-- ============================================
-- TABLE: Delivery
-- ============================================
CREATE TABLE IF NOT EXISTS Delivery (
  deliveryCode VARCHAR(20) PRIMARY KEY,
  deliveryDate DATE NOT NULL,
  quantityDelivered INT NOT NULL DEFAULT 0,
  deliveryStatus ENUM('Pending', 'Delivered', 'Failed', 'Returned') DEFAULT 'Pending',
  shipmentNumber VARCHAR(20),
  FOREIGN KEY (shipmentNumber) REFERENCES Shipment(shipmentNumber) ON DELETE SET NULL ON UPDATE CASCADE
);

-- ============================================
-- TABLE: Users (Authentication)
-- ============================================
CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INSERT DEFAULT ADMIN USER
-- Password: admin123 (bcrypt hashed)
-- ============================================
INSERT IGNORE INTO Users (username, password)
VALUES ('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');

-- ============================================
-- SAMPLE DATA
-- ============================================
INSERT IGNORE INTO Supplier VALUES
  ('SUP001', 'Rwanda Supply Co.', '+250788000001', 'KG 1 Ave, Kigali', 'rsc@example.com'),
  ('SUP002', 'East Africa Traders', '+250788000002', 'KN 5 Rd, Kigali', 'eat@example.com'),
  ('SUP003', 'Global Imports Ltd', '+250788000003', 'KK 15 Ave, Kigali', 'gil@example.com');

INSERT IGNORE INTO Shipment VALUES
  ('SHP001', '2026-06-01', 'Delivered', 'Kigali Warehouse', 'SUP001'),
  ('SHP002', '2026-06-02', 'In Transit', 'Musanze Depot', 'SUP002'),
  ('SHP003', '2026-06-03', 'Pending', 'Huye Distribution', 'SUP003');

INSERT IGNORE INTO Delivery VALUES
  ('DEL001', '2026-06-01', 150, 'Delivered', 'SHP001'),
  ('DEL002', '2026-06-02', 80, 'Pending', 'SHP002'),
  ('DEL003', '2026-06-03', 200, 'Pending', 'SHP003');

SELECT 'SCMS Database setup complete!' AS Status;
