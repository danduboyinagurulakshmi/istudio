import React from 'react';
import { Row, Col } from 'react-bootstrap';

const Features = () => {
  return (
    <div className="my-5">
      <Row className="text-center">
        <Col md={3}>
          <i className="fas fa-truck fa-3x text-primary"></i>
          <h5>Free Shipping</h5>
          <p>On orders over $50</p>
        </Col>
        <Col md={3}>
          <i className="fas fa-headset fa-3x text-primary"></i>
          <h5>24/7 Support</h5>
          <p>We're here to help</p>
        </Col>
        <Col md={3}>
          <i className="fas fa-undo-alt fa-3x text-primary"></i>
          <h5>Easy Returns</h5>
          <p>30-day return policy</p>
        </Col>
        <Col md={3}>
          <i className="fas fa-lock fa-3x text-primary"></i>
          <h5>Secure Payment</h5>
          <p>100% secure checkout</p>
        </Col>
      </Row>
    </div>
  );
};

export default Features;