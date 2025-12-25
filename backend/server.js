const express = require("express");
const cors = require("cors");


// connect database
require("./config/db");

// import routes
const authRoutes = require("./routes/auth");
const roomsRoutes = require("./routes/rooms");
const bookingRoutes = require("./routes/bookings");
const reviewsRoutes = require("./routes/reviews");


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewsRoutes);



// test route
app.get("/", (req, res) => {
  res.send("Hotel Management API running");
});

// start server
app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
