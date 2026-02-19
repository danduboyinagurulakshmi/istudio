import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const CartPage = () => {
  const [cart, setCart] = useState([]);

  // ✅ Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // ✅ Save helper
  const updateStorage = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // ✅ Increase quantity
  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateStorage(updatedCart);
  };

  // ✅ Decrease quantity
  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateStorage(updatedCart);
  };

  // ✅ Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    updateStorage(updatedCart);
  };

  // ✅ Total price (SAFE)
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <Container className="my-5">
      <h2 className="mb-4">🛒 My Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <Row>
            {cart.map((item) => (
              <Col md={12} key={item.id}>
                <Card className="mb-3 shadow-sm">
                  <Card.Body>
                    <Row className="align-items-center">
                      <Col md={2}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="img-fluid rounded"
                        />
                      </Col>

                      <Col md={3}>
                        <h5>{item.name}</h5>
                        <p className="text-muted mb-0">
                          ₹{item.price}
                        </p>
                      </Col>

                      <Col md={3}>
                        <div className="d-flex align-items-center gap-2">
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => decreaseQty(item.id)}
                          >
                            −
                          </Button>

                          <span className="fw-bold">
                            {item.quantity}
                          </span>

                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => increaseQty(item.id)}
                          >
                            +
                          </Button>
                        </div>
                      </Col>

                      <Col md={2}>
                        <strong>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </strong>
                      </Col>

                      <Col md={2}>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* ✅ Total Section */}
          <div className="text-end mt-4">
            <h4>Total: ₹{totalPrice.toFixed(2)}</h4>

            <Link to="/checkout" className="btn btn-primary mt-2">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </Container>
  );
};

export default CartPage;