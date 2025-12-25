const express = require("express");
const db = require("../config/db");

const router = express.Router();

// CREATE A BOOKING
router.post("/", (req, res) => {
  const { user_id, room_id, check_in, check_out } = req.body;

  if (!user_id || !room_id || !check_in || !check_out) {
    return res.status(400).json("All fields are required");
  }

  // check if room already booked for given dates
  const checkQuery = `
    SELECT * FROM bookings
    WHERE room_id = ?
    AND check_in < ?
    AND check_out > ?
  `;

  db.query(checkQuery, [room_id, check_out, check_in], (err, result) => {
    if (err) {
      return res.status(500).json("Database error");
    }

    if (result.length > 0) {
      return res.status(400).json("Room already booked for these dates");
    }

    // insert booking
    const insertQuery = `
      INSERT INTO bookings (user_id, room_id, check_in, check_out)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      insertQuery,
      [user_id, room_id, check_in, check_out],
      (err) => {
        if (err) {
          return res.status(500).json("Booking failed");
        }
        res.json("Booking successful");
      }
    );
  });
});

// VIEW ALL BOOKINGS
router.get("/", (req, res) => {
  db.query("SELECT * FROM bookings", (err, results) => {
    if (err) {
      return res.status(500).json("Database error");
    }
    res.json(results);
  });
});

module.exports = router;
