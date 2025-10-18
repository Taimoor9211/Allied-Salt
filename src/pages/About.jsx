import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 px-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">About Allied Salt</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Leading Pakistan's Salt Industry Since 2010 with Quality and Trust
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Journey</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Founded in 2010, Allied Salt began as a small family business with a simple mission: 
                  to provide pure, high-quality Himalayan salt to Pakistani households. 
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Today, we've grown into one of Pakistan's most trusted salt producers, 
                  serving thousands of families across the nation while maintaining our 
                  commitment to quality and purity.
                </p>
                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-green-600">14+</div>
                    <div className="text-gray-600">Years Experience</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-green-600">50K+</div>
                    <div className="text-gray-600">Happy Families</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-green-600">100%</div>
                    <div className="text-gray-600">Pure Quality</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-200 rounded-2xl h-48"></div>
                <div className="bg-emerald-200 rounded-2xl h-48 mt-8"></div>
                <div className="bg-lime-200 rounded-2xl h-48"></div>
                <div className="bg-green-300 rounded-2xl h-48 mt-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                To provide every Pakistani household with 100% pure, mineral-rich Himalayan salt 
                at affordable prices while maintaining the highest quality standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🔮</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg">
                To become Pakistan's most trusted salt brand, known for purity, quality, 
                and commitment to customer health and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience Quality?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Allied Salt for their daily needs.
          </p>
          <Link 
            to="/products"
            className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 inline-block"
          >
            Shop Our Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;