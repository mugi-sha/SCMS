const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET all shipments
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, sup.supplierName 
      FROM Shipment s 
      LEFT JOIN Supplier sup ON s.supplierCode = sup.supplierCode 
      ORDER BY s.shipmentDate DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single shipment
router.get('/:number', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM Shipment WHERE shipmentNumber = ?',
      [req.params.number]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Shipment not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create shipment
router.post('/', auth, async (req, res) => {
  const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
  if (!shipmentNumber || !shipmentDate)
    return res.status(400).json({ message: 'shipmentNumber and shipmentDate are required.' });
  try {
    await db.query(
      'INSERT INTO Shipment (shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode) VALUES (?, ?, ?, ?, ?)',
      [shipmentNumber, shipmentDate, shipmentStatus || 'Pending', destination, supplierCode]
    );
    res.status(201).json({ message: 'Shipment added successfully.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Shipment number already exists.' });
    res.status(500).json({ message: err.message });
  }
});

// PUT update shipment
router.put('/:number', auth, async (req, res) => {
  const { shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
  try {
    const [result] = await db.query(
      'UPDATE Shipment SET shipmentDate=?, shipmentStatus=?, destination=?, supplierCode=? WHERE shipmentNumber=?',
      [shipmentDate, shipmentStatus, destination, supplierCode, req.params.number]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Shipment not found.' });
    res.json({ message: 'Shipment updated successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE shipment
router.delete('/:number', auth, async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM Shipment WHERE shipmentNumber = ?',
      [req.params.number]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Shipment not found.' });
    res.json({ message: 'Shipment deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
