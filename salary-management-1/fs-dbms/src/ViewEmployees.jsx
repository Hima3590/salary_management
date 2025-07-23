import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ViewEmployees.css';

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/employee');
      if (!res.ok) {
        throw new Error('Failed to fetch employees');
      }
      const data = await res.json();
      setEmployees(data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to load employees. Please try again later.');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/employee/delete/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Failed to delete employee');
      }
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp._id !== id)
      );
    } catch (err) {
      console.error('Failed to delete:', err);
      setError('Failed to delete employee. Please try again later.');
    }
  };

  const handleUpdate = (id) => {
    navigate(`/update-employee/${id}`);
  };

  // Group employees by department
  const groupedByDepartment = employees.reduce((acc, employee) => {
    const departmentName = employee.department ? employee.department.name : 'No Department';
    if (!acc[departmentName]) {
      acc[departmentName] = [];
    }
    acc[departmentName].push(employee);
    return acc;
  }, {});

  return (
    <div className="employees-container">
      <h2>All Employees</h2>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : employees.length === 0 ? (
        <p>No employees available.</p>
      ) : (
        Object.keys(groupedByDepartment).map((department) => (
          <div key={department} className="department-section">
            <h3>{department}</h3>
            <div className="employee-list">
              {groupedByDepartment[department].map((emp) => (
                <div key={emp._id} className="employee-card">
                  <h3>{emp.name}</h3>
                  <p><strong>Position:</strong> {emp.position}</p>
                  <p><strong>Salary:</strong> ₹{emp.salary}</p>
                  <p><strong>Overtime Hours:</strong> {emp.overtimeHours || 0}</p>
                  <p><strong>Overtime Rate:</strong> ₹{emp.overtimeRate || 0}</p>
                  <p><strong>Bonus:</strong> ₹{emp.bonus || 0}</p>
                  <p><strong>Leave Days:</strong> {emp.leaveDays || 0}</p>

                  <div className="employee-actions">
                    <button onClick={() => handleUpdate(emp._id)}>Update</button>
                    <button onClick={() => handleDelete(emp._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewEmployees;
