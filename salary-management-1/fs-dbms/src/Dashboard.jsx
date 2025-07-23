import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import './Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

function Dashboard() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/dashboard/metrics');
        console.log('Fetched metrics:', res.data); // Debug log
        setMetrics(res.data);
      } catch (err) {
        console.error('Error fetching metrics:', err);
        setError('Failed to load metrics');
      } finally {
        setLoading(false);
      }
    };
  
    fetchMetrics();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>{error}</div>;
  if (!metrics) return <div>No data available</div>;

  const employeeCountData = metrics.employeeCountByDept || [];
  const averageSalaryData = metrics.averageSalaryByDept || [];

  const pieData = {
    labels: employeeCountData.map(dept => dept.department),
    datasets: [
      {
        label: 'Employee Distribution',
        data: employeeCountData.map(dept => dept.count),
        backgroundColor: ['#ef5350', '#ab47bc', '#42a5f5', '#66bb6a', '#ffa726']
      }
    ]
  };

  const barData = {
    labels: averageSalaryData.map(dept => dept.department),
    datasets: [
      {
        label: 'Average Salary (₹)',
        data: averageSalaryData.map(dept => dept.averageSalary),
        backgroundColor: '#42a5f5'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.dataset.label}: ${context.raw.toFixed(2)}`;
          }
        }
      },
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard</h2>
      <p>Total Employees: {metrics.totalEmployees}</p>
      <p>Total Departments: {metrics.totalDepartments}</p>
      <p>Average Salary: ₹{metrics.averageSalary?.toFixed(2) || 0}</p>

      <div className="chart-container">
        <div className="chart-item">
          <h3 className="chart-title">Average Salary by Department</h3>
          <Bar data={barData} options={chartOptions} />
        </div>
        <div className="chart-item">
          <h3 className="chart-title">Employee Distribution</h3>
          <Pie data={pieData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;