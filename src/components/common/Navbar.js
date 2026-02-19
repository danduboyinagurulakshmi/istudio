import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Form, FormControl, Button } from 'react-bootstrap';

const Navigation = () => {
  return (
    <Navbar bg="light" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">ShopEase</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link as={NavLink} to="/products">Products</Nav.Link>
            <Nav.Link as={NavLink} to="/categories">Categories</Nav.Link>
            <Nav.Link as={NavLink} to="/about">About Us</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>
          <Form className="d-flex me-2" action="/search">
            <FormControl type="search" placeholder="Search products" className="me-2" name="q" />
            <Button variant="outline-primary" type="submit"><i className="fas fa-search"></i></Button>
          </Form>
          <Button as={Link} to="/cart" variant="outline-dark"><i className="fas fa-shopping-cart"></i> Cart</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;