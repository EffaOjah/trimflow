import React from 'react';
import Hero from '../components/Hero';
import FeaturedBarbers from '../components/FeaturedBarbers';
import StylesGallery from '../components/StylesGallery';
import HowItWorks from '../components/HowItWorks';
import CustomerReviews from '../components/CustomerReviews';
import AreYouABarber from '../components/AreYouABarber';

const Marketplace = () => {
  React.useEffect(() => {
    document.title = "Kuttly - Find Your Cut. Find Your Barber.";
  }, []);

  return (
    <main className="flex-1 bg-white">
      <Hero />
      <FeaturedBarbers />
      <StylesGallery />
      <HowItWorks />
      <CustomerReviews />
      <AreYouABarber />
    </main>
  );
};

export default Marketplace;