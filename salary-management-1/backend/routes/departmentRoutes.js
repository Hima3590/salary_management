const express = require('express');
const mongoose = require('mongoose'); // Make sure mongoose is imported for ObjectId validation
const router = express.Router();
const Department = require('../modules/DepartmentModel');
const Employee = require('../modules/EmployeeModel');

// GET: Fetch departments (basic or with details based on query param)
router.get('/', async (req, res) => {
  const showDetails = req.query.details === 'true'; // Check query param for details

  try {
    if (showDetails) {
      // Aggregate query to fetch departments with detailed statistics about employees
      const departmentsWithStats = await Department.aggregate([
        {
          $lookup: {
            from: 'employees',
            localField: '_id',
            foreignField: 'department',
            as: 'employees',
          },
        },
        {
          $project: {
            name: 1,
            location: 1,
            head: 1,
            employeeCount: { $size: '$employees' }, // Employee count
            totalSalary: { $sum: '$employees.salary' }, // Total salary of employees in the department
            averageSalary: { $avg: '$employees.salary' }, // Average salary of employees
          },
        },
      ]);

      return res.status(200).json(departmentsWithStats);
    }

    // Basic department data without employee details
    const basicDepartments = await Department.find({}, { _id: 1, name: 1, head: 1, location: 1 });
    return res.status(200).json(basicDepartments);
  } catch (err) {
    console.error('Error fetching departments:', err.message);
    return res.status(500).json({ error: 'Failed to fetch departments' });
  }
});

// POST: Create a new department
router.post('/', async (req, res) => {
  try {
    const { name, location, head } = req.body;

    // Validate required fields
    if (!name || !location || !head) {
      return res.status(400).json({ error: 'All fields (name, location, head) are required' });
    }

    // Check for duplicates
    const duplicateDept = await Department.findOne({ name: name.trim() });
    if (duplicateDept) {
      return res.status(400).json({ error: 'Department with this name already exists' });
    }

    // Create new department
    const department = new Department({
      name: name.trim(),
      location: location.trim(),
      head: head.trim(),
    });

    await department.save();
    return res.status(201).json({ message: 'Department created successfully', department });
  } catch (err) {
    console.error('Error creating department:', err.message);
    return res.status(500).json({ error: 'Failed to create department' });
  }
});

// PUT: Update department by ID (head and location)
router.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { manager, location } = req.body;

    const updateData = {};
    if (manager) updateData.head = manager; // If manager is provided, update head
    if (location) updateData.location = location; // If location is provided, update location

    const updated = await Department.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'Department not found' });
    }

    return res.status(200).json({ message: 'Department updated successfully', updated });
  } catch (err) {
    console.error('Update error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
});

// DELETE: Remove department by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate if the ID is in the correct format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log("Invalid ObjectId format for ID:", id);
      return res.status(400).json({ message: 'Invalid department ID' });
    }

    const department = await Department.findById(id);
    if (!department) {
      console.log("Department not found for ID:", id);
      return res.status(404).json({ message: 'Department not found' });
    }

    // Check if there are any employees in the department
    const employees = await Employee.find({ department: department._id });
    if (employees.length > 0) {
      return res.status(400).json({ message: 'Cannot delete department with employees' });
    }

    // Delete department if no employees are found
    await Department.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Department deleted successfully' });

  } catch (err) {
    console.error('Delete error:', err.message);
    return res.status(500).json({ message: 'Failed to delete department' });
  }
});

module.exports = router;