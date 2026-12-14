import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarHeader from './components/NavbarHeader';
import EmployeeList from './components/EmployeeList';
import CreateEmployee from './components/CreateEmployee';
import EditEmployee from './components/EditEmployee';

function App() {
  return (
    <Router>
      <NavbarHeader />
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/employee/create" element={<CreateEmployee />} />
        <Route path="/employee/edit/:id" element={<EditEmployee />} />
      </Routes>
    </Router>
  );
}

export default App;