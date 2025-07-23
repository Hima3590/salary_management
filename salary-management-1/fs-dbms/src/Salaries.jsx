import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Salaries.css';

function Salaries() {
  const navigate = useNavigate();

  return (
    <div className="salaries-container">
      <h2 className="salaries-title">Salary Management</h2>
      <p className="salaries-description">
        Add, View salary details here.
      </p>
      <div className="actions-container">
        {/* <button className="action-btn">Add Salary</button> */}
        <button className="action-btn" onClick={() => navigate('/view-salaries')}>
          View Salaries
        </button>
        {/*<button className="action-btn" onClick={() => navigate('/update-salary')}>
          Update Salary
        </button>*/}
      </div>
    </div>
  );
}

export default Salaries;