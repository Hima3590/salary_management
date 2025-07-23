import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './navbar';
import Login from './Login';
import Dashboard from './Dashboard';
import Employees from './Employees';
import Salaries from './Salaries';
import Departments from './Departments';
import SignUp from './SignUp';
import AddEmployee from './AddEmployee';
import ViewEmployees from './ViewEmployees';
import UpdateEmployee from './UpdateEmployee';
import ViewSalaries from './ViewSalaries.jsx';
import UpdateSalary from './UpdateSalary.jsx';

// Import the new Department-related pages
import ViewDepartmentData from './ViewDepartmentData.jsx';
import UpdateDepartmentData from './UpdateDepartmentData.jsx';
import DeleteDepartmentData from './DeleteDepartmentData.jsx';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn && <Navbar />}
      <Routes>
        <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/view-employees" element={<ViewEmployees />} />
        <Route path="/update-employee/:id" element={<UpdateEmployee />} />
        <Route path="/salaries" element={<Salaries />} />
        <Route path="/view-salaries" element={<ViewSalaries />} />
        <Route path="/update-salary" element={<UpdateSalary />} />
        
        {/* Department routes */}
        <Route path="/departments" element={<Departments />} />
        <Route path="/departments/view" element={<ViewDepartmentData />} />
        <Route path="/departments/update" element={<UpdateDepartmentData />} />
        <Route path="/departments/delete" element={<DeleteDepartmentData />} />
      </Routes>
    </>
  );
}

export default App;