import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const RelatedProducts = () => {
  const related = [
    {
      id: 2,
      title: 'Classic Watch',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=150&fit=crop',
    },
    {
      id: 3,
      title: 'Leather Backpack',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=150&fit=crop',
    },
    {
      id: 4,
      title: 'Running Shoes',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=150&fit=crop',
    },
    {
      id: 9,
      title: 'Bluetooth Speaker',
      price: 45.99,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&h=150&fit=crop',
    },
    {
      id: 10,
      title: 'Sunglasses',
      price: 25.99,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=200&h=150&fit=crop',
    },
    {
      id: 12,
      title: 'Fitness Tracker',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=200&h=150&fit=crop',
    },
  ];

  return (
    <div className="mt-5">
      <h3>Related Products</h3>
      <Row>
        {related.map(product => (
          <Col md={4} key={product.id}>
            <Card className="product-card mb-3">
              <Card.Img variant="top" src={product.image} alt={product.title} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>${product.price.toFixed(2)}</Card.Text>
                <Link to={`/product/${product.id}`} className="btn btn-primary btn-sm">View</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default RelatedProducts;