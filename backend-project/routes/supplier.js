const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/auth');

// GET all suppliers
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Supplier ORDER BY supplierName');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single supplier
router.get('/:code', auth, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM Supplier WHERE supplierCode = ?', [req.params.code]);
    if (rows.length === 0) return res.status(404).json({ message: 'Supplier not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create supplier
router.post('/', auth, async (req, res) => {
  const { supplierCode, supplierName, telephone, address, email } = req.body;
  if (!supplierCode || !supplierName)
    return res.status(400).json({ message: 'supplierCode and supplierName are required.' });
  try {
    await db.query(
      'INSERT INTO Supplier (supplierCode, supplierName, telephone, address, email) VALUES (?, ?, ?, ?, ?)',
      [supplierCode, supplierName, telephone, address, email]
    );
    res.status(201).json({ message: 'Supplier added successfully.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Supplier code already exists.' });
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
