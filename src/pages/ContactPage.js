import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <Container className="my-5">
      {/* Header */}
      <Row className="text-center mb-5">
        <Col>
          <h1 className="fw-bold">Contact Us</h1>
          <p className="text-muted">
            We'd love to hear from you. Please fill out the form below.
          </p>
        </Col>
      </Row>

      <Row>
        {/* Contact Info */}
        <Col md={4} className="mb-4">
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <h4 className="fw-bold mb-3">Get in Touch</h4>

              <p className="text-muted mb-2">
                📍 <strong>Address:</strong><br />
                Cuddapah, Andhra Pradesh, India
              </p>

              <p className="text-muted mb-2">
                📞 <strong>Phone:</strong><br />
                +91 98765 43210
              </p>

              <p className="text-muted mb-2">
                📧 <strong>Email:</strong><br />
                support@yourstore.com
              </p>

              <p className="text-muted">
                🕒 <strong>Working Hours:</strong><br />
                Mon - Sat: 9:00 AM – 6:00 PM
              </p>
            </Card.Body>
          </Card>
        </Col>

        {/* Contact Form */}
        <Col md={8}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h4 className="fw-bold mb-4">Send Message</h4>

              {submitted && (
                <Alert variant="success">
                  ✅ Your message has been sent successfully!
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter subject"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Write your message..."
                    required
                  />
                </Form.Group>

                <Button type="submit" variant="primary" className="px-4">
                  Send Message
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;