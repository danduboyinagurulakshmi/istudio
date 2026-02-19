import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { Container, Button } from "react-bootstrap";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const handleOrder = () => {
    clearCart();
    navigate("/confirmation");
  };

  return (
    <Container className="my-5 text-center">
      <h2>Checkout</h2>
      <Button variant="success" onClick={handleOrder}>
        Place Order
      </Button>
    </Container>
  );
};

export default CheckoutPage;