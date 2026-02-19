import React from 'react';
import { Carousel, Button } from 'react-bootstrap';

const HeroSlider = () => {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=1920&h=600&fit=crop"
          alt="Summer Sale"
        />
        <Carousel.Caption>
          <h3>Summer Sale</h3>
          <p>Up to 50% off on selected items</p>
          <Button href="/products" variant="primary">Shop Now</Button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=600&fit=crop"
          alt="New Arrivals"
        />
        <Carousel.Caption>
          <h3>New Arrivals</h3>
          <p>Check out the latest products</p>
          <Button href="/products" variant="primary">Explore</Button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default HeroSlider;