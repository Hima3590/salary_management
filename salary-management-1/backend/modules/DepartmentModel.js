const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  location: String,
  head: String // Optional: who manages the department
});

module.exports = mongoose.model('Department', departmentSchema);