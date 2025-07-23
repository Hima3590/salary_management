import React, { useEffect, useState } from 'react';
import './UpdateSalary.css';

function UpdateSalary() {
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [newSalary, setNewSalary] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch('http://localhost:5000/employee');
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const handleUpdate = async () => {
    if (!selectedId || !newSalary) {
      return alert("Please select an employee and enter a salary");
    }

    // Find selected employee details
    const selectedEmp = employees.find(emp => emp._id === selectedId);
    if (!selectedEmp) {
      return alert("Employee not found");
    }

    const updatedData = {
      name: selectedEmp.name,
      position: selectedEmp.position,
      department: selectedEmp.department._id, // department is populated object
      salary: newSalary,
    };

    try {
      const res = await fetch(`http://localhost:5000/employee/update/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert(`Update failed: ${errorData.error}`);
        return;
      }

      alert("Salary updated successfully");
      setNewSalary('');
      setSelectedId('');
      fetchEmployees(); // Refresh list
    } catch (err) {
      console.error('Failed to update:', err);
      alert("Something went wrong while updating.");
    }
  };

  return (
    <div className="update-salary-container">
      <h2>Update Salary</h2>
      <label>Select Employee:</label>
      <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
        <option value="">-- Select --</option>
        {employees.map(emp => (
          <option key={emp._id} value={emp._id}>
            {emp.name}
          </option>
        ))}
      </select>

      <label>New Salary:</label>
      <input
        type="number"
        value={newSalary}
        onChange={(e) => setNewSalary(e.target.value)}
        placeholder="Enter new salary"
      />

      <button className="action-btn" onClick={handleUpdate}>Update Salary</button>
    </div>
  );
}

export default UpdateSalary;