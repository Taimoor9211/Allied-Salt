import React from 'react';

const ProductHeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 py-10 md:py-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-green-200 rounded-full"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-emerald-200 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-lime-200 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Trust Badge */}
        <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200 shadow-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
          Premium Quality Since 2010
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-800">
          Our <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">Products</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
          Discover our range of pure Himalayan salts for every need and occasion
        </p>
        
        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">12+</div>
            <div className="text-gray-600 text-sm">Salt Varieties</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">84+</div>
            <div className="text-gray-600 text-sm">Natural Minerals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">100%</div>
            <div className="text-gray-600 text-sm">Pure Himalayan</div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="flex justify-center space-x-4">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-3 h-3 bg-lime-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
          <path 
            fill="#ffffff" 
            fillOpacity="1" 
            d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default ProductHeroSection;