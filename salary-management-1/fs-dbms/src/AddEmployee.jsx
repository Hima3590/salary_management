import React, { useEffect, useState } from 'react';
import './Employees.css';

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: '',
    position: '',
    department: '',
    salary: '',
    overtimeHours: '',
    overtimeRate: '',
    bonus: '',
    leaveDays: '',
    esl: '',       // Added ESL field
    rating: '',    // Added Rating field
  });

  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch departments on component mount
  useEffect(() => {
    fetch('http://localhost:5000/department')
      .then(res => res.json())
      .then(data => {
        setDepartments(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching departments:', err);
        setMessage('Failed to load departments');
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  // Function to calculate salary based on rating
  const calculateSalary = (baseSalary, rating) => {
    if (rating >= 1 && rating <= 5) {
      const ratingFactor = (rating - 1) * 0.05; // Increase by 5% per rating point
      return baseSalary * (1 + ratingFactor);
    }
    return baseSalary; // If no valid rating, return base salary
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmployee = {
      name: employee.name.trim(),
      position: employee.position.trim(),
      department: employee.department,
      salary: Number(employee.salary),
      overtimeHours: Number(employee.overtimeHours) || 0,
      overtimeRate: Number(employee.overtimeRate) || 0,
      bonus: Number(employee.bonus) || 0,
      leaveDays: Number(employee.leaveDays) || 0,
      esl: Number(employee.esl) || 0,          // Added ESL logic
      rating: Number(employee.rating) || 1,   // Added Rating logic, default to 1 if empty
    };

    // Ensure salary is updated based on rating
    trimmedEmployee.salary = calculateSalary(trimmedEmployee.salary, trimmedEmployee.rating);

    if (!trimmedEmployee.name || !trimmedEmployee.position || !trimmedEmployee.department || isNaN(trimmedEmployee.salary)) {
      setMessage('Please fill in all required fields');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/employee/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmedEmployee),
      });

      const data = await response.json();

      if (response.status === 201) {
        setMessage('Employee added successfully!');
        setEmployee({
          name: '',
          position: '',
          department: '',
          salary: '',
          overtimeHours: '',
          overtimeRate: '',
          bonus: '',
          leaveDays: '',
          esl: '',         // Reset ESL
          rating: '',      // Reset Rating
        });
      } else {
        setMessage(data.error || 'Failed to add employee');
      }
    } catch (err) {
      console.error('Submit error:', err);
      setMessage('Server error. Please try again later.');
    } finally {
      setSubmitting(false);
    }

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="employees-container">
      <h2 className="employees-title">Add New Employee</h2>
      <form onSubmit={handleSubmit} className="employee-form">
        <input
          type="text"
          name="name"
          value={employee.name}
          onChange={handleChange}
          placeholder="Employee Name"
          required
        />
        <input
          type="text"
          name="position"
          value={employee.position}
          onChange={handleChange}
          placeholder="Position"
          required
        />

        <select
          name="department"
          value={employee.department}
          onChange={handleChange}
          required
          disabled={loading}
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept._id} value={dept._id}>
              {dept.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="salary"
          value={employee.salary}
          onChange={handleChange}
          placeholder="Salary"
          min="0"
          required
        />
        <input
          type="number"
          name="overtimeHours"
          value={employee.overtimeHours}
          onChange={handleChange}
          placeholder="Overtime Hours"
          min="0"
        />
        <input
          type="number"
          name="overtimeRate"
          value={employee.overtimeRate}
          onChange={handleChange}
          placeholder="Overtime Rate"
          min="0"
        />
        <input
          type="number"
          name="bonus"
          value={employee.bonus}
          onChange={handleChange}
          placeholder="Bonus"
          min="0"
        />
        <input
          type="number"
          name="leaveDays"
          value={employee.leaveDays}
          onChange={handleChange}
          placeholder="Leave Days"
          min="0"
        />
        <input
          type="number"
          name="esl"
          value={employee.esl}
          onChange={handleChange}
          placeholder="Earned/Sick Leave"
          min="0"
        />
        <input
          type="number"
          name="rating"
          value={employee.rating}
          onChange={handleChange}
          placeholder="Rating (1-5)"
          min="1"
          max="5"
        />

        <button type="submit" className="action-btn" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Add Employee'}
        </button>
      </form>

      {message && (
        <p className={`message ${message.includes('success') ? 'success' : 'error'}`}>
          {message}
        </p>
      )}
    </div>
  );
}

export default AddEmployee;