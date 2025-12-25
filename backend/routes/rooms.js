const express = require("express");
const db = require("../config/db");

const router = express.Router();

// GET all rooms
router.get("/", (req, res) => {
  db.query("SELECT * FROM rooms", (err, results) => {
    if (err) {
      return res.status(500).json("Database error");
    }
    res.json(results);
  });
});

// ADD a room (admin use)
router.post("/", (req, res) => {
  const { room_number, type, price, capacity, description } = req.body;

  db.query(
    "INSERT INTO rooms (room_number, type, price, capacity, description) VALUES (?, ?, ?, ?, ?)",
    [room_number, type, price, capacity, description],
    (err) => {
      if (err) {
        return res.status(400).json("Error adding room");
      }
      res.json("Room added successfully");
    }
  );
});

module.exports = router;
