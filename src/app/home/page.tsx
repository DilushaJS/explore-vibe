import React from 'react'
import HeroSection from './components/hero'
import Banner from '@/components/layout/ui/banner'
import Testimonials from './components/testimonials'

const Homepage = () => {
  return (
    <div>
      <HeroSection />
      <Banner />
      <Testimonials />
    </div>
  )
}

export default Homepage