import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';

const ShopByCategory = () => {
  const categories = [
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
      description: 'Gadgets & devices',
    },
    {
      name: 'Fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=200&fit=crop',
      description: 'Clothing & accessories',
    },
    {
      name: 'Home & Living',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=300&h=200&fit=crop',
      description: 'Furniture & decor',
    },
  ];

  return (
    <div className="my-5">
      <h2 className="text-center mb-4">Shop by Category</h2>
      <Row>
        {categories.map((cat, idx) => (
          <Col md={4} key={idx}>
            <Card>
              <Card.Img variant="top" src={cat.image} alt={cat.name} />
              <Card.Body className="text-center">
                <Card.Title>{cat.name}</Card.Title>
                <Card.Text>{cat.description}</Card.Text>
                <Button href={`/products?category=${cat.name}`} variant="outline-primary">
                  View Products
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ShopByCategory;