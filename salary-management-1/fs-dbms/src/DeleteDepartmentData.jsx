import React, { useState, useEffect } from 'react';
import './Departments.css';
import axios from 'axios';

function DeleteDepartmentData() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch departments on mount
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await axios.get('http://localhost:5000/department');
        setDepartments(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching departments:', error.message);
        setError('Failed to fetch departments');
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await axios.delete(`http://localhost:5000/department/${id}`);
        setDepartments(departments.filter(dep => dep._id !== id));
        alert('Department deleted successfully');
      } catch (error) {
        console.error('Error deleting department:', error.message);
        setError('Failed to delete department');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="page-container">
      <h2>Delete Department Data</h2>
      {error && <div className="error-message">{error}</div>}

      <ul className="delete-list">
        {departments.map((dep, index) => (
          <li key={dep._id}>
            <div className="department-label">
              <span>{index + 1}.</span>
              <span>{dep.name}</span>
            </div>
            <button className="delete-button" onClick={() => handleDelete(dep._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DeleteDepartmentData;
