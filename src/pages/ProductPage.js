import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import products from '../data/products';

const ProductsPage = () => {
  // ✅ read category from URL
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category');

  // ✅ filter products safely
  const filteredProducts = category
    ? products.filter(
        (p) =>
          p.category.toLowerCase().trim() ===
          category.toLowerCase().trim()
      )
    : products;

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">
        {category ? `${category} Products` : 'All Products'}
      </h2>

      {/* ✅ show message if empty */}
      {filteredProducts.length === 0 && (
        <p className="text-center">No products found in this category.</p>
      )}

      <Row>
        {filteredProducts.map((product) => (
          <Col key={product.id} sm={12} md={6} lg={4} xl={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <div className="product-img-wrapper">
                <Card.Img
                  variant="top"
                  src={product.image}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src =
                      'https://via.placeholder.com/500x500?text=No+Image';
                  }}
                  style={{ height: '220px', objectFit: 'cover' }}
                />
              </div>

              <Card.Body className="d-flex flex-column">
                <Card.Title>{product.name}</Card.Title>

                <Card.Text className="text-muted">
                  ⭐ {product.rating}
                </Card.Text>

                <h5 className="mb-3">${product.price.toFixed(2)}</h5>

                <Link to={`/product/${product.id}`} className="mt-auto">
                  <Button variant="primary" className="w-100">
                    View Details
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductsPage;