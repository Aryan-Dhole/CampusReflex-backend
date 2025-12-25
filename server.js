import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import User from "./models/User.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("CampusReflex API is running 🚀");
});

app.get("/api/me", async (req, res) => {
  let user = await User.findOne();

  if (!user) {
    user = await User.create({
      name: "Aryan Haridas Dhole",
      rollNo: "615",
      pid: "675732",
      program: "FE ELEC",
      semester: 1,
    });
  }

  res.json(user);
});



// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
