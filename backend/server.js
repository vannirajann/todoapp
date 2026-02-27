const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// CONNECT TO MONGODB
async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://rdxrajan12:varajan%40123@todoapp.scdhbdb.mongodb.net/todoDB?retryWrites=true&w=majority"
    );
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.log("❌ MongoDB Connection Error:");
    console.log(error.message);
  }
}

connectDB();

// Simple test route
app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});