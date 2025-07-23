require('dotenv').config(); // Load environment variables

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const User = require('./modules/User');  // User model
const Employee = require('./modules/EmployeeModel'); // Employee model
const Department = require('./modules/DepartmentModel'); // Department model

const employeeRoutes = require('./routes/employeeRoutes'); // Employee routes
const departmentRoutes = require('./routes/departmentRoutes'); // Department routes
const dashboardRoutes = require('./routes/dashboardRoutes'); // Dashboard routes

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse incoming JSON

// MongoDB Connection
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err.message);
    process.exit(1);
  }
}
connectDB();

// Sign-up Route
app.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Username or Email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: 'User created successfully!' });
  } catch (err) {
  console.error('Signup error:', err); // FULL error, not just message
  res.status(500).json({ message: 'Server error. Please try again later.' });
}

});

// Login Route
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (user && await bcrypt.compare(password, user.password)) {
      return res.status(200).json({ message: "Login successful" });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Route handlers
app.use('/employee', employeeRoutes);
app.use('/department', departmentRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});