const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema({
  lectureNo: {
    type: Number,
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // assuming your teacher is stored in a User model
    required: true
  },day:{
    type:Number,
    required:true
  },
  subject: {
    type: String,
    required: true
  },
  roomNo: {
    type: String,
    required: true
  },
  start: {
    type: String,
    required: true
  },
  end: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Lecture", lectureSchema);
