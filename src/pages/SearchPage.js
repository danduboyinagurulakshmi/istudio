import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  // Expanded search results
  const results = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=150&fit=crop',
    },
    {
      id: 2,
      name: 'Classic Watch',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=150&fit=crop',
    },
    {
      id: 5,
      name: 'Smartphone',
      price: 699.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=150&fit=crop',
    },
    {
      id: 6,
      name: 'Coffee Maker',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb7d9f4b1a?w=200&h=150&fit=crop',
    },
    {
      id: 9,
      name: 'Bluetooth Speaker',
      price: 45.99,
      image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&h=150&fit=crop',
    },
    {
      id: 10,
      name: 'Sunglasses',
      price: 25.99,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=200&h=150&fit=crop',
    },
    {
      id: 11,
      name: 'Desk Lamp',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200&h=150&fit=crop',
    },
    {
      id: 12,
      name: 'Fitness Tracker',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=200&h=150&fit=crop',
    },
  ];

  return (
    <Container className="my-5">
      <h2>Search Results for "{query}"</h2>
      <Row>
        {results.map(product => (
          <Col md={3} key={product.id}>
            <Card className="product-card mb-4">
              <Card.Img variant="top" src={product.image} alt={product.name} />
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>${product.price.toFixed(2)}</Card.Text>
                <Link to={`/product/${product.id}`} className="btn btn-primary btn-sm">
                  View
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default SearchPage;