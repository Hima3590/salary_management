const express = require('express');
const router = express.Router();
const Employee = require('../modules/EmployeeModel');
const Department = require('../modules/DepartmentModel');

// GET all employees
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find().populate('department', 'name').lean();
    res.status(200).json(employees);
  } catch (err) {
    console.error('Error fetching employees:', err.message);
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

// GET single employee by ID
router.get('/:id', async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('department', 'name').lean();
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json(employee);
  } catch (err) {
    console.error('Error fetching employee:', err.message);
    res.status(500).json({ error: 'Failed to load employee data' });
  }
});

// POST: Add new employee
router.post('/add', async (req, res) => {
  try {
    let { name, position, department, salary, overtimeHours, overtimeRate, bonus, leaveDays } = req.body;

    name = name?.trim();
    position = position?.trim();
    salary = Number(salary);
    overtimeHours = Number(overtimeHours) || 0;  // Default to 0 if not provided
    overtimeRate = Number(overtimeRate) || 0;    // Default to 0 if not provided
    bonus = Number(bonus) || 0;                  // Default to 0 if not provided
    leaveDays = Number(leaveDays) || 0;          // Default to 0 if not provided

    if (!name || !position || !department || !salary) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const departmentExists = await Department.findById(department).lean();
    if (!departmentExists) {
      return res.status(400).json({ error: 'Invalid department ID' });
    }

    const newEmployee = new Employee({ 
      name, 
      position, 
      department, 
      salary, 
      overtimeHours, 
      overtimeRate, 
      bonus, 
      leaveDays 
    });
    await newEmployee.save();

    res.status(201).json(newEmployee);
  } catch (err) {
    console.error('Error adding employee:', err.message);
    res.status(500).json({ error: 'Failed to add employee' });
  }
});

// PUT: Update employee
router.put('/update/:id', async (req, res) => {
  try {
    let { name, position, department, salary, overtimeHours, overtimeRate, bonus, leaveDays } = req.body;

    name = name?.trim();
    position = position?.trim();
    salary = Number(salary);
    overtimeHours = Number(overtimeHours) || 0;  // Default to 0 if not provided
    overtimeRate = Number(overtimeRate) || 0;    // Default to 0 if not provided
    bonus = Number(bonus) || 0;                  // Default to 0 if not provided
    leaveDays = Number(leaveDays) || 0;          // Default to 0 if not provided

    if (!name || !position || !department || !salary) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const departmentExists = await Department.findById(department).lean();
    if (!departmentExists) {
      return res.status(400).json({ error: 'Invalid department ID' });
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      { 
        name, 
        position, 
        department, 
        salary, 
        overtimeHours, 
        overtimeRate, 
        bonus, 
        leaveDays 
      },
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.status(200).json(updatedEmployee);
  } catch (err) {
    console.error('Error updating employee:', err.message);
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

// DELETE: Delete employee
router.delete('/delete/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ error: 'Employee not found' });
    }

    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (err) {
    console.error('Error deleting employee:', err.message);
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

module.exports = router;