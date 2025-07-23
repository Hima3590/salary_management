import React from 'react';
import './Departments.css'; // Importing the CSS file for styling
import { useNavigate } from 'react-router-dom';

function Departments() {
  const navigate = useNavigate();

  return (
    <div className="departments-container">
      <h2 className="departments-title">Department Management</h2>
      <p className="departments-description">
        Analyze salary and employee data department-wise. You can view,
        manage, and compare data based on the department.
      </p>
      <div className="action-buttons">
        <button
          className="action-btn view-btn"
          onClick={() => navigate('/departments/view')}
        >
          View Data
        </button>
        <button
          className="action-btn update-btn"
          onClick={() => navigate('/departments/update')}
        >
          Update Data
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => navigate('/departments/delete')}
        >
          Delete Data
        </button>
      </div>
    </div>
  );
}

export default Departments;