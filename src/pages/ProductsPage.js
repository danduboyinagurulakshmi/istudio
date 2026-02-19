import React from "react";
import { useLocation } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import products from "../data/products";

// ✅ LOCAL STORAGE CART FUNCTION
const addToCartLocal = (product) => {
  const existing = JSON.parse(localStorage.getItem("cart")) || [];

  const found = existing.find((item) => item.id === product.id);

  let updatedCart;

  if (found) {
    updatedCart = existing.map((item) =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatedCart = [...existing, { ...product, quantity: 1 }];
  }

  localStorage.setItem("cart", JSON.stringify(updatedCart));

  // ✅ nice feedback
  alert("✅ Added to cart");
};

const ProductsPage = () => {
  const location = useLocation();

  // ✅ read category
  const params = new URLSearchParams(location.search);
  const categoryParam = params.get("category");
  const selectedCategory = categoryParam
    ? decodeURIComponent(categoryParam)
    : null;

  // ✅ filter
  const filteredProducts = selectedCategory
    ? products.filter(
        (p) =>
          p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    : products;

  return (
    <Container className="my-5">
      <h2 className="mb-4">
        {selectedCategory ? `${selectedCategory} Products` : "All Products"}
      </h2>

      <Row>
        {filteredProducts.map((product) => (
          <Col md={4} sm={6} xs={12} key={product.id}>
            <Card className="mb-4 h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={product.image}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>₹{product.price}</Card.Text>

                {/* ✅ FIXED BUTTON */}
                <Button
                  variant="success"
                  className="w-100"
                  onClick={() => addToCartLocal(product)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductsPage;