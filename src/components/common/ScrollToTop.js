import React, { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    isVisible && (
      <Button
        onClick={scrollToTop}
        style={{ position: 'fixed', bottom: '30px', right: '30px', borderRadius: '50%', width: '50px', height: '50px' }}
        variant="primary"
      >
        <i className="fas fa-arrow-up"></i>
      </Button>
    )
  );
};

export default ScrollToTop;