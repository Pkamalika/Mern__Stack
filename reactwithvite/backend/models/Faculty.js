const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  experience: { type: String, required: true },
  department: { type: String, required: true },
  image: { type: String, required: true },
  email: { type: String, required: true },
  specialization: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Faculty", facultySchema);
