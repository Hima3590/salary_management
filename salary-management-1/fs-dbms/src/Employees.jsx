import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Employees.css';

function Employees() {
  const navigate = useNavigate();

  return (
    <div className="employees-container">
      <h2 className="employees-title">Employee Management</h2>
      <p className="employees-description">Add, View, Update, and Delete employees here.</p>
      <div className="actions-container">
        <button className="action-btn" onClick={() => navigate('/add-employee')}>Add Employee</button>
        <button className="action-btn" onClick={() => navigate('/view-employees')}>View Employees</button>
      </div>
    </div>
  );
}

export default Employees;