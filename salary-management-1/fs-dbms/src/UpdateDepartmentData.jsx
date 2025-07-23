import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Departments.css';

function UpdateDepartmentData() {
  const [formData, setFormData] = useState({
    departmentId: '',
    manager: '',
    location:''
  });
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    // Fetch all departments for dropdown
    axios.get('http://localhost:5000/department')
      .then(res => setDepartments(res.data))
      .catch(err => console.error('Error fetching departments:', err));
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { departmentId, manager } = formData;
      const res = await axios.put(`http://localhost:5000/department/update/${departmentId}`, {
        manager:formData.manager,location:formData.location
      });
      alert(res.data.message);
    } catch (err) {
      console.error('Error updating department:', err);
      alert('Update failed');
    }
  };

  return (
    <div className="page-container">
      <h2>Update Department Data</h2>
      <form className="update-form" onSubmit={handleSubmit}>
        <label>
          Select Department:
          <select name="departmentId" value={formData.departmentId} onChange={handleChange}>
            <option value="">--Select--</option>
            {departments.map((dept) => (
              <option key={dept._id} value={dept._id}>{dept.name}</option>
            ))}
          </select>
        </label>
        <label>
          Manager:
          <input
            type="text"
            name="manager"
            value={formData.manager}
            onChange={handleChange}
          />
        </label>
        <label>
  Location:
  <input
    type="text"
    name="location"
    value={formData.location}
    onChange={handleChange}
  />
</label>
        
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateDepartmentData;