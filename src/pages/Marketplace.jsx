import React from 'react'
import Hero from '../components/Hero'
import FeaturedBarbers from '../components/FeaturedBarbers'
import StylesGallery from '../components/StylesGallery'
import HowItWorks from '../components/HowItWorks'
import CustomerReviews from '../components/CustomerReviews'
import AreYouABarber from '../components/AreYouABarber'

const Marketplace = () => {
  React.useEffect(() => {
    document.title = "TrimFlow - Discover Top Barbers in Nigeria";
  }, []);
  return (
    <>
      <main>
        <Hero />
        <FeaturedBarbers />
        <StylesGallery />
        <div className="bg-slate-50 py-12">
          <HowItWorks />
        </div>
        <CustomerReviews />
        <AreYouABarber />
      </main>
    </>
  )
}

export default Marketplace
