const express = require("express");
const db = require("../config/db");

const router = express.Router();

// ADD REVIEW
router.post("/", (req, res) => {
  const { user_id, room_id, rating, comment } = req.body;

  if (!user_id || !room_id || !rating) {
    return res.status(400).json("Missing fields");
  }

  db.query(
    "INSERT INTO reviews (user_id, room_id, rating, comment) VALUES (?, ?, ?, ?)",
    [user_id, room_id, rating, comment],
    (err) => {
      if (err) {
        return res.status(500).json("Failed to add review");
      }
      res.json("Review added successfully");
    }
  );
});

// GET REVIEWS FOR A ROOM
router.get("/:roomId", (req, res) => {
  const roomId = req.params.roomId;

  db.query(
    "SELECT * FROM reviews WHERE room_id = ?",
    [roomId],
    (err, results) => {
      if (err) {
        return res.status(500).json("Failed to load reviews");
      }
      res.json(results);
    }
  );
});

module.exports = router;
