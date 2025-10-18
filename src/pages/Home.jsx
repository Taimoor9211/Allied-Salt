import React from 'react'
import HomeHeroSection from '../components/Home/HomeHeroSection'
import FeaturesSection from '../components/Home/FeaturesSection'
import TestimonialsSection from '../components/Home/TestimonialsSection'

const Home = () => {
  return (
    <div className="min-h-screen">
        <HomeHeroSection/>
        <FeaturesSection/>
        <TestimonialsSection/>
    </div>
  )
}

export default Home