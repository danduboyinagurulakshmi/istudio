import React from "react";
import { Container } from "react-bootstrap";

const ConfirmationPage = () => {
  return (
    <Container className="my-5 text-center">
      <h2>🎉 Order Placed Successfully!</h2>
      <p>Your order will be delivered soon.</p>
    </Container>
  );
};

export default ConfirmationPage;