import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:9999';

const CreateEmployee = () => {
  const [departments, setDepartments] = useState([]);
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [empSalary, setEmpSalary] = useState('');
  const [empGender, setEmpGender] = useState('Male');
  const [empBirthdate, setEmpBirthdate] = useState('');
  const [depId, setDepId] = useState('');

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API_URL}/departments`)
      .then((res) => setDepartments(res.data))
      .catch((err) => console.error('Error loading departments:', err));
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!lastName.trim()) {
      newErrors.lastName = 'Last Name is required and cannot be empty.';
    }
    if (!firstName.trim()) {
      newErrors.firstName = 'First Name is required and cannot be empty.';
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newEmployee = {
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim()
      },
      empSalary: Number(empSalary),
      empGender,
      empBirthdate,
      depId: Number(depId),
      supervisorId: null,
      dependents: []
    };

    try {
      await axios.post(`${API_URL}/employees`, newEmployee);
      alert('Employee created successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error creating employee:', error);
      alert('Failed to create employee!');
    }
  };

  return (
    <Container style={{ maxWidth: '550px' }}>
      <Card className="p-4 shadow-sm">
        <h4 className="text-center mb-4">Create New Employee</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Last Name (*)</Form.Label>
            <Form.Control
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errors.lastName && <div className="text-danger small mt-1">{errors.lastName}</div>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>First Name (*)</Form.Label>
            <Form.Control
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errors.firstName && <div className="text-danger small mt-1">{errors.firstName}</div>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Salary (VND) (*)</Form.Label>
            <Form.Control
              type="number"
              value={empSalary}
              onChange={(e) => setEmpSalary(e.target.value)}
            />
            {errors.empSalary && <div className="text-danger small mt-1">{errors.empSalary}</div>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select value={empGender} onChange={(e) => setEmpGender(e.target.value)}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Birthdate</Form.Label>
            <Form.Control
              type="date"
              value={empBirthdate}
              onChange={(e) => setEmpBirthdate(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Department (*)</Form.Label>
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

          <Row>
            <Col>
              <Button type="submit" variant="dark" className="w-100">
                Save
              </Button>
            </Col>
            <Col>
              <Button
                type="button"
                variant="secondary"
                className="w-100"
                onClick={() => navigate('/')}
              >
                Cancel
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>
    </Container>
  );
};

export default CreateEmployee;