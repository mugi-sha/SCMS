const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Mock database file path
const dbPath = path.join(__dirname, '../mock-data.json');

// Initialize mock data
const mockData = {
  users: [
    {
      id: 1,
      username: 'admin',
      password: '$2a$10$N0xGbfBwMY9af80TuiCp9.DNC17sM6EGp0esTEmBbTuKIKYzqE/ie' // admin123
    }
  ],
  suppliers: [
    { supplierCode: 'SUP001', supplierName: 'Rwanda Supply Co.', telephone: '+250788000001', address: 'KG 1 Ave, Kigali', email: 'rsc@example.com' },
    { supplierCode: 'SUP002', supplierName: 'East Africa Traders', telephone: '+250788000002', address: 'KN 5 Rd, Kigali', email: 'eat@example.com' },
    { supplierCode: 'SUP003', supplierName: 'Global Imports Ltd', telephone: '+250788000003', address: 'KK 15 Ave, Kigali', email: 'gil@example.com' }
  ],
  shipments: [
    { shipmentNumber: 'SHP001', shipmentDate: '2026-06-01', shipmentStatus: 'Delivered', destination: 'Kigali Warehouse', supplierCode: 'SUP001' },
    { shipmentNumber: 'SHP002', shipmentDate: '2026-06-02', shipmentStatus: 'In Transit', destination: 'Musanze Depot', supplierCode: 'SUP002' },
    { shipmentNumber: 'SHP003', shipmentDate: '2026-06-03', shipmentStatus: 'Pending', destination: 'Huye Distribution', supplierCode: 'SUP003' }
  ],
  deliveries: [
    { deliveryCode: 'DEL001', deliveryDate: '2026-06-01', quantityDelivered: 150, deliveryStatus: 'Delivered', shipmentNumber: 'SHP001' },
    { deliveryCode: 'DEL002', deliveryDate: '2026-06-02', quantityDelivered: 80, deliveryStatus: 'Pending', shipmentNumber: 'SHP002' },
    { deliveryCode: 'DEL003', deliveryDate: '2026-06-03', quantityDelivered: 200, deliveryStatus: 'Pending', shipmentNumber: 'SHP003' }
  ]
};

// Initialize database file if it doesn't exist
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify(mockData, null, 2));
}

// Read data from file
const readData = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return mockData;
  }
};

// Write data to file
const writeData = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Mock pool for compatibility with existing code
const promisePool = {
  query: async (sql, params) => {
    const data = readData();

    // Handle Users queries
    if (sql.includes('SELECT * FROM Users WHERE username')) {
      const [username] = params;
      const user = data.users.find(u => u.username === username);
      return [[user || []]];
    }

    if (sql.includes('INSERT INTO Users')) {
      const [username, password] = params;
      const newUser = {
        id: Math.max(...data.users.map(u => u.id), 0) + 1,
        username,
        password
      };
      data.users.push(newUser);
      writeData(data);
      return [{ insertId: newUser.id }];
    }

    // Handle Supplier queries
    if (sql.includes('SELECT * FROM Supplier')) {
      return [[data.suppliers]];
    }

    if (sql.includes('SELECT * FROM Supplier WHERE supplierCode')) {
      const [code] = params;
      const supplier = data.suppliers.find(s => s.supplierCode === code);
      return [[supplier || []]];
    }

    if (sql.includes('INSERT INTO Supplier')) {
      const [code, name, phone, address, email] = params;
      const newSupplier = { supplierCode: code, supplierName: name, telephone: phone, address, email };
      data.suppliers.push(newSupplier);
      writeData(data);
      return [{ insertId: 1 }];
    }

    if (sql.includes('UPDATE Supplier')) {
      const [name, phone, address, email, code] = params;
      const supplier = data.suppliers.find(s => s.supplierCode === code);
      if (supplier) {
        supplier.supplierName = name;
        supplier.telephone = phone;
        supplier.address = address;
        supplier.email = email;
        writeData(data);
      }
      return [{ changedRows: 1 }];
    }

    if (sql.includes('DELETE FROM Supplier')) {
      const [code] = params;
      const index = data.suppliers.findIndex(s => s.supplierCode === code);
      if (index > -1) {
        data.suppliers.splice(index, 1);
        writeData(data);
      }
      return [{ affectedRows: 1 }];
    }

    // Handle Shipment queries
    if (sql.includes('SELECT * FROM Shipment')) {
      return [[data.shipments]];
    }

    if (sql.includes('SELECT * FROM Shipment WHERE shipmentNumber')) {
      const [num] = params;
      const shipment = data.shipments.find(s => s.shipmentNumber === num);
      return [[shipment || []]];
    }

    if (sql.includes('INSERT INTO Shipment')) {
      const [num, date, status, dest, code] = params;
      const newShipment = { shipmentNumber: num, shipmentDate: date, shipmentStatus: status, destination: dest, supplierCode: code };
      data.shipments.push(newShipment);
      writeData(data);
      return [{ insertId: 1 }];
    }

    if (sql.includes('UPDATE Shipment')) {
      const [date, status, dest, code, num] = params;
      const shipment = data.shipments.find(s => s.shipmentNumber === num);
      if (shipment) {
        shipment.shipmentDate = date;
        shipment.shipmentStatus = status;
        shipment.destination = dest;
        shipment.supplierCode = code;
        writeData(data);
      }
      return [{ changedRows: 1 }];
    }

    if (sql.includes('DELETE FROM Shipment')) {
      const [num] = params;
      const index = data.shipments.findIndex(s => s.shipmentNumber === num);
      if (index > -1) {
        data.shipments.splice(index, 1);
        writeData(data);
      }
      return [{ affectedRows: 1 }];
    }

    // Handle Delivery queries
    if (sql.includes('SELECT * FROM Delivery')) {
      return [[data.deliveries]];
    }

    if (sql.includes('SELECT * FROM Delivery WHERE deliveryCode')) {
      const [code] = params;
      const delivery = data.deliveries.find(d => d.deliveryCode === code);
      return [[delivery || []]];
    }

    if (sql.includes('INSERT INTO Delivery')) {
      const [code, date, qty, status, shipNum] = params;
      const newDelivery = { deliveryCode: code, deliveryDate: date, quantityDelivered: qty, deliveryStatus: status, shipmentNumber: shipNum };
      data.deliveries.push(newDelivery);
      writeData(data);
      return [{ insertId: 1 }];
    }

    if (sql.includes('UPDATE Delivery')) {
      const [date, qty, status, shipNum, code] = params;
      const delivery = data.deliveries.find(d => d.deliveryCode === code);
      if (delivery) {
        delivery.deliveryDate = date;
        delivery.quantityDelivered = qty;
        delivery.deliveryStatus = status;
        delivery.shipmentNumber = shipNum;
        writeData(data);
      }
      return [{ changedRows: 1 }];
    }

    if (sql.includes('DELETE FROM Delivery')) {
      const [code] = params;
      const index = data.deliveries.findIndex(d => d.deliveryCode === code);
      if (index > -1) {
        data.deliveries.splice(index, 1);
        writeData(data);
      }
      return [{ affectedRows: 1 }];
    }

    return [[]];
  }
};

module.exports = promisePool;
