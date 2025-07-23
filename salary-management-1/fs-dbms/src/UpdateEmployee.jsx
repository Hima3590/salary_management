import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './UpdateEmployee.css';

const leavePenalty = 500; // Fixed penalty per leave day
const ratingIncreaseFactors = {
  excellent: 0.1, // 10% increase for excellent
  good: 0.05,    // 5% increase for good
  average: 0,    // No change for average
};

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: '',
    position: '',
    department: '',
    baseSalary: 0,
    overtimeHours: 0,
    overtimeRate: 0,
    bonus: 0,
    leaveDays: 0,
    esl: 0,
    salary: 0,
    rating: '',
  });
  const [departments, setDepartments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployee();
    fetchDepartments();
  }, []);

  const fetchEmployee = async () => {
    try {
      const res = await fetch(`http://localhost:5000/employee/${id}`);
      if (!res.ok) throw new Error('Failed to fetch employee data');
      const data = await res.json();
      setEmployee({
        name: data.name || '',
        position: data.position || '',
        department: data.department ? data.department._id : '',
        baseSalary: data.salary || 0,
        overtimeHours: data.overtimeHours || 0,
        overtimeRate: data.overtimeRate || 0,
        bonus: data.bonus || 0,
        leaveDays: data.leaveDays || 0,
        esl: data.esl || 0,
        salary: data.salary || 0,
        rating: data.rating || '',
      });
    } catch (error) {
      console.error('Error fetching employee:', error);
      setError('Failed to fetch employee data');
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await fetch(`http://localhost:5000/department`);
      const data = await res.json();
      setDepartments(data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const calculateSalary = (updatedEmployee) => {
    const {
      baseSalary,
      overtimeHours,
      overtimeRate,
      bonus,
      leaveDays,
      esl,
      rating
    } = updatedEmployee;

    const overtimePay = overtimeHours * overtimeRate;

    // ✅ Updated leave logic: only deduct if leaveDays > esl
    const extraLeaves = Math.max(0, leaveDays - esl);
    const leaveDeduction = extraLeaves * leavePenalty;

    const ratingBonusFactor = ratingIncreaseFactors[rating] || 0;
    const ratingBonus = baseSalary * ratingBonusFactor;

    return baseSalary + overtimePay + bonus - leaveDeduction + ratingBonus;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedEmployee = {
      ...employee,
      [name]: name === 'name' || name === 'position' || name === 'department' || name === 'rating'
        ? value
        : Number(value)
    };

    updatedEmployee.salary = calculateSalary(updatedEmployee);
    setEmployee(updatedEmployee);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/employee/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employee)
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Update failed');

      navigate('/view-employees');
    } catch (error) {
      console.error('Error updating employee:', error);
      setError(error.message);
    }
  };

  return (
    <div className="update-container">
      <h2>Update Employee Details</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Basic Information</legend>

          <label>
            Name:
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              required
            />
          </label>

          <label>
            Position:
            <input
              type="text"
              name="position"
              value={employee.position}
              onChange={handleChange}
              placeholder="Enter position"
              required
            />
          </label>

          <label>
            Department:
            <select
              name="department"
              value={employee.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept._id} value={dept._id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend>Work & Compensation Details</legend>

          <label>
            Base Salary:
            <input
              type="number"
              name="baseSalary"
              value={employee.baseSalary}
              onChange={handleChange}
              placeholder="Base Salary"
              step="any"
              required
            />
          </label>

          <label>
            Overtime Hours:
            <input
              type="number"
              name="overtimeHours"
              value={employee.overtimeHours}
              onChange={handleChange}
              placeholder="Overtime Hours"
              step="any"
            />
          </label>

          <label>
            Overtime Rate (per hour):
            <input
              type="number"
              name="overtimeRate"
              value={employee.overtimeRate}
              onChange={handleChange}
              placeholder="Overtime Rate"
              step="any"
            />
          </label>

          <label>
            Bonus:
            <input
              type="number"
              name="bonus"
              value={employee.bonus}
              onChange={handleChange}
              placeholder="Bonus"
              step="any"
            />
          </label>

          <label>
            Leave Days:
            <input
              type="number"
              name="leaveDays"
              value={employee.leaveDays}
              onChange={handleChange}
              placeholder="Leave Days"
              step="any"
            />
          </label>

          <label>
            Earned/Sick Leave:
            <input
              type="number"
              name="esl"
              value={employee.esl}
              onChange={handleChange}
              placeholder="Earned/Sick Leave"
              min="0"
              step="any"
            />
          </label>

          <label>
            Rating:
            <select
              name="rating"
              value={employee.rating}
              onChange={handleChange}
              required
            >
              <option value="">Select Rating</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="average">Average</option>
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend>Calculated Salary</legend>

          <label>
            Total Salary (calculated):
            <input
              type="number"
              name="salary"
              value={employee.salary}
              readOnly
              placeholder="Calculated Salary"
            />
          </label>
        </fieldset>

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateEmployee;
