import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavbarHeader = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">Employee System</Navbar.Brand>
        <Nav className="ms-auto align-items-center gap-3">
          <Nav.Link as={Link} to="/" className="text-light">Home / Employee List</Nav.Link>
          <Button as={Link} to="/employee/create" variant="secondary" size="sm">
            + Add Employee
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavbarHeader;