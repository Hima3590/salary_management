const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  salary: { type: Number, required: true },
  overtimeHours: { type: Number, default: 0 },
  overtimeRate: { type: Number, default: 0 },
  bonus: { type: Number, default: 0 },
  leaveDays: { type: Number, default: 0 },
  esl: { type: Number, default: 0 },        // New field: allowed earned/sick leave days
  rating: { type: Number, min: 1, max: 5 }, // New field: employee performance rating (1 to 5)
});

const Employee = mongoose.model('Employee', EmployeeSchema);

module.exports = Employee;