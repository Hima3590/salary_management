import React, { useEffect, useState } from 'react';
import './ViewSalaries.css';

function ViewSalaries() {
  const [salaries, setSalaries] = useState([]);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    try {
      const res = await fetch('http://localhost:5000/employee');
      const data = await res.json();
      setSalaries(data);
    } catch (error) {
      console.error('Error fetching salaries:', error);
    }
  };

  return (
    <div className="view-salaries-container">
      <h2>View Salaries</h2>
      {salaries.length === 0 ? (
        <p>No salary data found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Position</th>
              <th>Department</th>
              <th>Salary</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map(emp => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.position}</td>
                {/* Check if department is an object, then access the name */}
                <td>{emp.department ? emp.department.name : 'N/A'}</td>
                <td>₹{emp.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewSalaries;