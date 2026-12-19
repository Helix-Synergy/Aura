const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

async function connectDB() {
  if (!process.env.MONGODB_URL) {
    throw new Error("MONGODB_URL is required.");
  }
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("Connected to the database.");
}

module.exports = connectDB;
