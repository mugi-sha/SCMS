const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET /api/reports?type=daily|weekly|monthly
router.get('/', auth, async (req, res) => {
  const { type } = req.query;

  let dateFilter = '';
  if (type === 'daily') {
    dateFilter = 'DATE(d.deliveryDate) = CURDATE()';
  } else if (type === 'weekly') {
    dateFilter = 'YEARWEEK(d.deliveryDate, 1) = YEARWEEK(CURDATE(), 1)';
  } else if (type === 'monthly') {
    dateFilter = 'MONTH(d.deliveryDate) = MONTH(CURDATE()) AND YEAR(d.deliveryDate) = YEAR(CURDATE())';
  } else {
    dateFilter = '1=1';
  }

  try {
    // Deliveries report
    const [deliveries] = await db.query(`
      SELECT d.*, s.destination, s.shipmentStatus, sup.supplierName
      FROM Delivery d
      LEFT JOIN Shipment s ON d.shipmentNumber = s.shipmentNumber
      LEFT JOIN Supplier sup ON s.supplierCode = sup.supplierCode
      WHERE ${dateFilter}
      ORDER BY d.deliveryDate DESC
    `);

    // Shipments report
    let shipDateFilter = dateFilter.replace(/d\./g, 's.');
    if (type === 'daily') shipDateFilter = 'DATE(s.shipmentDate) = CURDATE()';
    else if (type === 'weekly') shipDateFilter = 'YEARWEEK(s.shipmentDate, 1) = YEARWEEK(CURDATE(), 1)';
    else if (type === 'monthly') shipDateFilter = 'MONTH(s.shipmentDate) = MONTH(CURDATE()) AND YEAR(s.shipmentDate) = YEAR(CURDATE())';
    else shipDateFilter = '1=1';

    const [shipments] = await db.query(`
      SELECT s.*, sup.supplierName
      FROM Shipment s
      LEFT JOIN Supplier sup ON s.supplierCode = sup.supplierCode
      WHERE ${shipDateFilter}
      ORDER BY s.shipmentDate DESC
    `);

    // Suppliers summary
    const [suppliers] = await db.query('SELECT * FROM Supplier ORDER BY supplierName');

    // Summary stats
    const [stats] = await db.query(`
      SELECT
        COUNT(DISTINCT sup.supplierCode) as totalSuppliers,
        COUNT(DISTINCT s.shipmentNumber) as totalShipments,
        COUNT(DISTINCT d.deliveryCode) as totalDeliveries,
        COALESCE(SUM(d.quantityDelivered), 0) as totalQuantity
      FROM Supplier sup
      LEFT JOIN Shipment s ON sup.supplierCode = s.supplierCode
      LEFT JOIN Delivery d ON s.shipmentNumber = d.shipmentNumber
    `);

    res.json({
      type: type || 'all',
      stats: stats[0],
      deliveries,
      shipments,
      suppliers
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
