import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CategoryPage = () => {
  const categories = [
    {
      id: 1,
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
      description: 'Gadgets and devices',
    },
    {
      id: 2,
      name: 'Fashion',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=200&fit=crop',
      description: 'Clothing and accessories',
    },
    {
      id: 3,
      name: 'Home & Living',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=300&h=200&fit=crop',
      description: 'Furniture and decor',
    },
    {
      id: 4,
      name: 'Sports',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&h=200&fit=crop',
      description: 'Fitness and sports gear',
    },
    {
      id: 5,
      name: 'Books',
      image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=200&fit=crop',
      description: 'Educational and story books',
    },
    {
      id: 6,
      name: 'Beauty',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=200&fit=crop',
      description: 'Skincare and beauty products',
    },
    {
      id: 7,
      name: 'Toys',
      image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=300&h=200&fit=crop',
      description: 'Fun toys for kids',
    },
  ];

  return (
    <Container className="my-5">
      <h1 className="mb-4">Categories</h1>
      <Row>
        {categories.map((cat) => (
          <Col md={4} sm={6} xs={12} key={cat.id}>
            <Card className="mb-4 shadow-sm h-100">
              <Card.Img variant="top" src={cat.image} alt={cat.name} />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{cat.name}</Card.Title>
                <Card.Text>{cat.description}</Card.Text>

                {/* ✅ IMPORTANT FIX HERE */}
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="btn btn-primary mt-auto"
                >
                  View Products
                </Link>

              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CategoryPage;