import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const AboutPage = () => {
  return (
    <Container className="my-5">
      {/* Hero Section */}
      <Row className="mb-5 text-center">
        <Col>
          <h1 className="fw-bold">About Our Store</h1>
          <p className="text-muted">
            Your trusted destination for quality products at the best prices.
          </p>
        </Col>
      </Row>

      {/* Who We Are */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800"
            alt="about us"
            className="img-fluid rounded shadow-sm"
          />
        </Col>
        <Col md={6}>
          <h3 className="fw-semibold">Who We Are</h3>
          <p className="text-muted">
            We are a modern e-commerce platform dedicated to providing customers
            with high-quality products across multiple categories including
            electronics, fashion, home essentials, sports, books, beauty, and
            toys.
          </p>
          <p className="text-muted">
            Our mission is to make online shopping simple, secure, and enjoyable
            for everyone.
          </p>
        </Col>
      </Row>

      {/* Mission / Vision */}
      <Row className="mb-5">
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body className="text-center">
              <h4 className="fw-bold">🎯 Our Mission</h4>
              <p className="text-muted">
                To deliver quality products with excellent customer experience
                and fast delivery.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body className="text-center">
              <h4 className="fw-bold">🚀 Our Vision</h4>
              <p className="text-muted">
                To become one of the most trusted and customer-friendly online
                shopping platforms.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body className="text-center">
              <h4 className="fw-bold">💎 Our Values</h4>
              <p className="text-muted">
                Quality, transparency, customer satisfaction, and continuous
                innovation.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Why Choose Us */}
      <Row className="text-center">
        <Col>
          <h3 className="fw-semibold mb-4">Why Choose Us?</h3>
        </Col>
      </Row>

      <Row>
        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <h5>✅ Quality Products</h5>
              <p className="text-muted small">
                Carefully selected items from trusted sources.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <h5>🚚 Fast Delivery</h5>
              <p className="text-muted small">
                Quick and reliable shipping to your doorstep.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <h5>🔒 Secure Shopping</h5>
              <p className="text-muted small">
                Safe and protected payment experience.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <h5>💬 24/7 Support</h5>
              <p className="text-muted small">
                Friendly customer support whenever you need.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutPage;