const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  students: { type: String, required: true },
  faculty: { type: String, required: true },
  placement: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
