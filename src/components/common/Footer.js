import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5>ShopEase</h5>
            <p>Your one-stop shop for everything.</p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-decoration-none">Privacy Policy</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Follow Us</h5>
            <a href="#" className="me-2"><i className="fab fa-facebook fa-2x"></i></a>
            <a href="#" className="me-2"><i className="fab fa-twitter fa-2x"></i></a>
            <a href="#"><i className="fab fa-instagram fa-2x"></i></a>
          </Col>
        </Row>
        <hr />
        <p className="text-center mb-0">&copy; 2025 ShopEase. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;