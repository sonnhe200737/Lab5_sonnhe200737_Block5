import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:9999';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [existingEmployee, setExistingEmployee] = useState(null);
  const [departments, setDepartments] = useState([]);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [empSalary, setEmpSalary] = useState('');
  const [depId, setDepId] = useState('');
  const [empGender, setEmpGender] = useState('Male');
  const [empBirthdate, setEmpBirthdate] = useState('');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, depRes] = await Promise.all([
          axios.get(`${API_URL}/employees/${id}`),
          axios.get(`${API_URL}/departments`)
        ]);

        const emp = empRes.data;
        setExistingEmployee(emp);
        setDepartments(depRes.data);

        setFirstName(emp.empName?.firstName || '');
        setLastName(emp.empName?.lastName || '');
        setEmpSalary(emp.empSalary ?? '');
        setDepId(String(emp.depId ?? ''));
        setEmpGender(emp.empGender || 'Male');
        setEmpBirthdate(emp.empBirthdate || '');
      } catch (error) {
        console.error('Error loading employee:', error);
        alert('Employee not found!');
        navigate('/');
      }
    };

    fetchData();
  }, [id, navigate]);

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) {
      newErrors.firstName = 'First Name is required and cannot be empty.';
    }
    if (!lastName.trim()) {
      newErrors.lastName = 'Last Name is required and cannot be empty.';
    }
    if (!empSalary || Number(empSalary) <= 0 || isNaN(Number(empSalary))) {
      newErrors.empSalary = 'Salary is required and must be a positive number greater than 0.';
    }
    if (!depId) {
      newErrors.depId = 'Please select a department.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!validate() || !existingEmployee) return;

    // Giữ nguyên dependents, supervisorId và các trường khác của existingEmployee
    const updatedEmployee = {
      ...existingEmployee,
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim()
      },
      empSalary: Number(empSalary),
      depId: Number(depId),
      empGender,
      empBirthdate
    };

    try {
      await axios.put(`${API_URL}/employees/${id}`, updatedEmployee);
      alert('Employee profile updated successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error updating employee:', error);
      alert('Failed to update employee!');
    }
  };

  return (
    <Container style={{ maxWidth: '550px' }}>
      <Card className="shadow-sm">
        <Card.Header className="bg-secondary text-white fw-bold">
          Edit Employee Profile
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handleSaveChanges}>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              {errors.firstName && <div className="text-danger small mt-1">{errors.firstName}</div>}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              {errors.lastName && <div className="text-danger small mt-1">{errors.lastName}</div>}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Salary (VND)</Form.Label>
              <Form.Control
                type="number"
                value={empSalary}
                onChange={(e) => setEmpSalary(e.target.value)}
              />
              {errors.empSalary && <div className="text-danger small mt-1">{errors.empSalary}</div>}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Select value={depId} onChange={(e) => setDepId(e.target.value)}>
                <option value="">-- Select Department --</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.depName}
                  </option>
                ))}
              </Form.Select>
              {errors.depId && <div className="text-danger small mt-1">{errors.depId}</div>}
            </Form.Group>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Gender</Form.Label>
                  <Form.Select value={empGender} onChange={(e) => setEmpGender(e.target.value)}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Birthdate</Form.Label>
                  <Form.Control
                    type="date"
                    value={empBirthdate}
                    onChange={(e) => setEmpBirthdate(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2">
              <Button type="button" variant="outline-secondary" onClick={() => navigate('/')}>
                Cancel
              </Button>
              <Button type="submit" variant="dark">
                Save Changes
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default EditEmployee;