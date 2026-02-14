// config/mongodbconnection.js
const mongoose = require("mongoose");

const mongodbconnection = async (url) => {
  try {
    await mongoose.connect(url );
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.log("❌ MongoDB connection failed");
    console.error(err);
  }
};

module.exports = mongodbconnection;
