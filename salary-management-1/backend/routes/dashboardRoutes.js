const express = require('express');
const router = express.Router();
const Employee = require('../modules/EmployeeModel');
const Department = require('../modules/DepartmentModel');

// GET: Dashboard metrics
router.get('/metrics', async (req, res) => {
  try {
    // Total number of employees
    const totalEmployees = await Employee.countDocuments();

    // Total number of departments
    const totalDepartments = await Department.countDocuments();

    // Employee count per department
    const employeeCountByDept = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'departments',
          localField: '_id',
          foreignField: '_id',
          as: 'departmentInfo'
        }
      },
      { $unwind: '$departmentInfo' },
      {
        $project: {
          _id: 0,
          department: '$departmentInfo.name',
          count: 1
        }
      }
    ]);

    // Average salary per department
    const averageSalaryByDept = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          averageSalary: { $avg: '$salary' }
        }
      },
      {
        $lookup: {
          from: 'departments',
          localField: '_id',
          foreignField: '_id',
          as: 'departmentInfo'
        }
      },
      { $unwind: '$departmentInfo' },
      {
        $project: {
          _id: 0,
          department: '$departmentInfo.name',
          averageSalary: 1
        }
      }
    ]);

    // Overall average salary
    const avgSalaryResult = await Employee.aggregate([
      {
        $group: {
          _id: null,
          averageSalary: { $avg: '$salary' }
        }
      }
    ]);
    const averageSalary = avgSalaryResult[0]?.averageSalary || 0;

    // Final response
    res.status(200).json({
      totalEmployees,
      totalDepartments,
      averageSalary,
      employeeCountByDept,
      averageSalaryByDept
    });

  } catch (err) {
    console.error('Error fetching dashboard metrics:', err.message);
    res.status(500).json({ error: 'Failed to load dashboard metrics' });
  }
});

module.exports = router;