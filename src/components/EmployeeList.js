import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Form, Table, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:9999';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepts, setSelectedDepts] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [empRes, depRes, proRes, workRes] = await Promise.all([
          axios.get(`${API_URL}/employees`),
          axios.get(`${API_URL}/departments`),
          axios.get(`${API_URL}/projects`),
          axios.get(`${API_URL}/workons`)
        ]);

        // 2. Default Sorting: giảm dần theo empSalary
        const sortedEmployees = [...empRes.data].sort(
          (a, b) => Number(b.empSalary) - Number(a.empSalary)
        );

        setEmployees(sortedEmployees);
        setDepartments(depRes.data);
        setProjects(proRes.data);
        setWorkons(workRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchAllData();
  }, []);

  // Lấy tên phòng ban theo depId
  const getDepartmentName = (depId) => {
    const dept = departments.find((d) => String(d.id) === String(depId));
    return dept ? dept.depName : 'Unknown';
  };

  // Function 4: Tính danh sách dự án + số giờ làm việc
  const getParticipatingProjects = (empId) => {
    const empWorkons = workons.filter((w) => String(w.empId) === String(empId));
    if (empWorkons.length === 0) {
      return 'Has not participated';
    }

    return empWorkons
      .map((w) => {
        const proj = projects.find((p) => String(p.id) === String(w.proId));
        const proName = proj ? proj.proName : 'Unknown Project';
        return `${proName} (${w.workHours} hours)`;
      })
      .join('; ');
  };

  // Xử lý chọn checkbox phòng ban
  const handleDeptCheckboxChange = (depId) => {
    const idStr = String(depId);
    setSelectedDepts((prev) =>
      prev.includes(idStr) ? prev.filter((id) => id !== idStr) : [...prev, idStr]
    );
  };

  // Xử lý nút Delete
  const handleDelete = async (id) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this employee?');
    if (!isConfirmed) return;

    try {
      await axios.delete(`${API_URL}/employees/${id}`);
      setEmployees((prev) => prev.filter((emp) => String(emp.id) !== String(id)));
    } catch (error) {
      console.error('Failed to delete employee:', error);
      alert('Failed to delete employee!');
    }
  };

  // Lọc theo Search Bar và Checkbox Department
  const filteredEmployees = employees.filter((emp) => {
    const firstName = emp.empName?.firstName || '';
    const lastName = emp.empName?.lastName || '';
    const keyword = searchTerm.trim().toLowerCase();

    const matchesSearch =
      !keyword ||
      firstName.toLowerCase().includes(keyword) ||
      lastName.toLowerCase().includes(keyword);

    const matchesDept =
      selectedDepts.length === 0 || selectedDepts.includes(String(emp.depId));

    return matchesSearch && matchesDept;
  });

  return (
    <Container>
      <Row>
        {/* Sidebar Filter */}
        <Col md={3} className="mb-4">
          <Card>
            <Card.Header className="bg-dark text-white fw-bold">
              Departments Filter
            </Card.Header>
            <Card.Body>
              {departments.map((dept) => (
                <Form.Check
                  key={dept.id}
                  type="checkbox"
                  id={`dept-${dept.id}`}
                  label={dept.depName}
                  checked={selectedDepts.includes(String(dept.id))}
                  onChange={() => handleDeptCheckboxChange(dept.id)}
                  className="mb-2"
                />
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Main Employee Directory */}
        <Col md={9}>
          <h4 className="mb-3">Employee Directory</h4>

          {/* Search Bar */}
          <Form.Control
            type="text"
            placeholder="Search by Employee Name (e.g. An, Tran)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-3"
          />

          <Table striped bordered hover responsive className="align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Salary</th>
                <th>Department</th>
                <th>Dependents</th>
                <th>Participating Projects (Total Hours)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{`${emp.empName?.lastName || ''} ${emp.empName?.firstName || ''}`}</td>
                    <td>{Number(emp.empSalary).toLocaleString('vi-VN')} VND</td>
                    <td>{getDepartmentName(emp.depId)}</td>
                    <td className="text-center">
                      {Array.isArray(emp.dependents) ? emp.dependents.length : 0}
                    </td>
                    <td>{getParticipatingProjects(emp.id)}</td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate(`/employee/detail/${emp.id}`)}
                        >
                          Detail
                        </Button>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => navigate(`/employee/edit/${emp.id}`)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="dark"
                          size="sm"
                          onClick={() => handleDelete(emp.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default EmployeeList;