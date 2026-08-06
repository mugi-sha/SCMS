const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET all deliveries
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT d.*, s.destination, s.shipmentDate, sup.supplierName
      FROM Delivery d
      LEFT JOIN Shipment s ON d.shipmentNumber = s.shipmentNumber
      LEFT JOIN Supplier sup ON s.supplierCode = sup.supplierCode
      ORDER BY d.deliveryDate DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single delivery
router.get('/:code', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Delivery WHERE deliveryCode = ?',
      [req.params.code]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Delivery not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create delivery
router.post('/', auth, async (req, res) => {
  const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
  if (!deliveryCode || !deliveryDate)
    return res.status(400).json({ message: 'deliveryCode and deliveryDate are required.' });
  try {
    await db.query(
      'INSERT INTO Delivery (deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber) VALUES (?, ?, ?, ?, ?)',
      [deliveryCode, deliveryDate, quantityDelivered || 0, deliveryStatus || 'Pending', shipmentNumber]
    );
    res.status(201).json({ message: 'Delivery added successfully.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Delivery code already exists.' });
    res.status(500).json({ message: err.message });
  }
});

// PUT update delivery
router.put('/:code', auth, async (req, res) => {
  const { deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE Delivery SET deliveryDate=?, quantityDelivered=?, deliveryStatus=?, shipmentNumber=? WHERE deliveryCode=?',
      [deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, req.params.code]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Delivery not found.' });
    res.json({ message: 'Delivery updated successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE delivery
router.delete('/:code', auth, async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Delivery WHERE deliveryCode = ?',
      [req.params.code]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Delivery not found.' });
    res.json({ message: 'Delivery deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
