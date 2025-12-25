import { useEffect, useState } from "react";
import api from "../services/api";

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [reviews, setReviews] = useState({});
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.get("/rooms").then(res => setRooms(res.data));
  }, []);

  const loadReviews = async (roomId) => {
    const res = await api.get(`/reviews/${roomId}`);
    setReviews(prev => ({ ...prev, [roomId]: res.data }));
  };

  const bookRoom = async (roomId) => {
    if (!checkIn || !checkOut) {
      alert("Select dates");
      return;
    }

    try {
      await api.post("/bookings", {
        user_id: 1,
        room_id: roomId,
        check_in: checkIn,
        check_out: checkOut,
      });
      alert("Booking successful");
    } catch (err) {
      alert(err.response?.data || "Booking failed");
    }
  };

  const addReview = async (roomId) => {
    try {
      await api.post("/reviews", {
        user_id: 1,
        room_id: roomId,
        rating,
        comment,
      });
      alert("Review added");
      setRating("");
      setComment("");
      loadReviews(roomId);
    } catch {
      alert("Failed to add review");
    }
  };

  return (
    <div>
      <h2>Available Rooms</h2>

      <label>Check-in:</label>
      <input type="date" onChange={e => setCheckIn(e.target.value)} />
      <br />

      <label>Check-out:</label>
      <input type="date" onChange={e => setCheckOut(e.target.value)} />
      <br /><br />

      {rooms.map(room => (
        <div key={room.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p><b>Room:</b> {room.room_number}</p>
          <p><b>Type:</b> {room.type}</p>
          <p><b>Price:</b> ₹{room.price}</p>

          <button onClick={() => bookRoom(room.id)}>Book</button>
          <button onClick={() => loadReviews(room.id)}>View Reviews</button>

          <div>
            <input
              placeholder="Rating (1-5)"
              value={rating}
              onChange={e => setRating(e.target.value)}
            />
            <input
              placeholder="Comment"
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <button onClick={() => addReview(room.id)}>Add Review</button>
          </div>

          {reviews[room.id]?.map(r => (
            <p key={r.id}>⭐ {r.rating} — {r.comment}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Rooms;
