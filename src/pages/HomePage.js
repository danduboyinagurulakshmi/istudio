import React from 'react';
import HeroSlider from '../components/home/HeroSlider';
import ShopByCategory from '../components/home/ShopByCategory';
import LatestProducts from '../components/home/LatestProducts';
import Features from '../components/home/Features';
import { Container } from 'react-bootstrap';

const HomePage = () => {
  return (
    <>
      <HeroSlider />
      <Container>
        <ShopByCategory />
        <LatestProducts />
        <Features />
      </Container>
    </>
  );
};

export default HomePage;