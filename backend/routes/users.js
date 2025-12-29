const express = require('express');
const router = express.Router();
const db = require('../db');

/* ---------------- CREATE ---------------- */
router.post('/', (req, res) => {
    const { name, email } = req.body;

    const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
    db.query(sql, [name, email], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: 'User added successfully',
            userId: result.insertId
        });
    });
});

/* ---------------- READ ALL ---------------- */
router.get('/', (req, res) => {
    const sql = "SELECT * FROM users";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

/* ---------------- READ SINGLE ---------------- */
router.get('/:id', (req, res) => {
    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
});

/* ---------------- UPDATE ---------------- */
router.put('/:id', (req, res) => {
    const { name, email } = req.body;

    const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
    db.query(sql, [name, email, req.params.id], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: 'User updated successfully' });
    });
});

/* ---------------- DELETE ---------------- */
router.delete('/:id', (req, res) => {
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: 'User deleted successfully' });
    });
});

module.exports = router;