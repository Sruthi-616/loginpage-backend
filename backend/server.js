const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server is working");
});

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/loginDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Auth routes
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
