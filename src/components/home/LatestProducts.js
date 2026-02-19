import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LatestProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    },
    {
      id: 2,
      name: 'Classic Watch',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop',
    },
    {
      id: 3,
      name: 'Leather Backpack',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop',
    },
    {
      id: 4,
      name: 'Running Shoes',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop',
    },
    {
      id: 5,
      name: 'Smartphone',
      price: 699.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    },
    {
      id: 6,
      name: 'Coffee Maker',
      price: 49.99,
      image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTBOaEPNTzXR4Q6F7pdj8-FVNlQ-LdoqNOKFgV_3gnGshCXxGLYxQRTuHcEtWehZvh6mVxnTAqCOF1wlWknXwySREBvKOVKtb4x27dubGFv8FUvO2YPFBX_wQ',
    },
    {
      id: 7,
      name: 'Yoga Mat',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300&h=200&fit=crop',
    },
    {
      id: 8,
      name: 'Novel Book Set',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop',
    },
    

  ];

  return (
    <div className="my-5">
      <h2 className="text-center mb-4">Latest Products</h2>
      <Row>
        {products.map(product => (
          <Col md={3} key={product.id}>
            <Card className="product-card mb-4">
              <Card.Img variant="top" src={product.image} alt={product.name} />
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>${product.price.toFixed(2)}</Card.Text>
                <Link to={`/product/${product.id}`}>
                  <Button variant="primary">View</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default LatestProducts;