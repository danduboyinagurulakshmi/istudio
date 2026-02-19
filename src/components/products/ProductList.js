import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProductList = ({ filters }) => {
  // Expanded product list
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 59.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    },
    {
      id: 2,
      name: 'Classic Watch',
      price: 129.99,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop',
    },
    {
      id: 3,
      name: 'Leather Backpack',
      price: 89.99,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop',
    },
    {
      id: 4,
      name: 'Running Shoes',
      price: 79.99,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
    },
    {
      id: 5,
      name: 'Smartphone',
      price: 699.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    },
    {
      id: 6,
      name: 'Coffee Maker',
      price: 49.99,
      category: 'Home & Living',
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb7d9f4b1a?w=300&h=200&fit=crop',
    },
    {
      id: 7,
      name: 'Yoga Mat',
      price: 29.99,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300&h=200&fit=crop',
    },
    {
      id: 8,
      name: 'Novel Book Set',
      price: 39.99,
      category: 'Books',
      image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop',
    },
    {
      id: 9,
      name: 'Bluetooth Speaker',
      price: 45.99,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=200&fit=crop',
    },
    {
      id: 10,
      name: 'Sunglasses',
      price: 25.99,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=200&fit=crop',
    },
    {
      id: 11,
      name: 'Desk Lamp',
      price: 34.99,
      category: 'Home & Living',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=200&fit=crop',
    },
    {
      id: 12,
      name: 'Fitness Tracker',
      price: 89.99,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=300&h=200&fit=crop',
    },
  ];

  // In a real app, filter products based on `filters` prop
  const filteredProducts = products; // placeholder

  return (
    <Row>
      {filteredProducts.map(product => (
        <Col md={4} key={product.id}>
          <Card className="product-card mb-4">
            <Card.Img variant="top" src={product.image} alt={product.name} />
            <Card.Body>
              <Card.Title>{product.name}</Card.Title>
              <Card.Text>${product.price.toFixed(2)}</Card.Text>
              <Link to={`/product/${product.id}`}>
                <Button variant="primary">View Details</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;