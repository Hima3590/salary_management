import React, { useState, useEffect } from 'react';
import './Departments.css';

function ViewDepartmentData() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch department data with statistics
    fetch('http://localhost:5000/department?details=true')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok: ' + response.statusText);
        }
        return response.json();
      })
      .then((data) => {
        setDepartments(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-container">
      <h2>View Department Data</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>Department Name</th>
            <th>Manager</th>
            <th>Location</th>
            <th>Number of Employees</th>
            <th>Total Salary</th>
            <th>Average Salary</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept._id}>
              <td>{dept.name}</td>
              <td>{dept.head || 'Not Assigned'}</td>
              <td>{dept.location || 'Not Available'}</td>
              <td>{dept.employeeCount || 0}</td>
              <td>${dept.totalSalary?.toFixed(2) || 0}</td>
              <td>${dept.averageSalary?.toFixed(2) || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewDepartmentData;