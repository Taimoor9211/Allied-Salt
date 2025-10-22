import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../Icons';

const ReadytoExperienceQuality = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <section className="relative py-14 md:py-22 bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-32 h-32 bg-green-200 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-emerald-200 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-lime-200 rounded-full blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-gray-800">
          Ready to Experience <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">Quality</span>?
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join thousands of satisfied customers who trust Allied Salt for their daily needs.
        </p>
        
        <Link 
          to="/products"
          onClick={handleScrollToTop}
          className="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 inline-flex items-center gap-3 shadow-2xl hover:shadow-3xl transform hover:scale-105"
        >
          Shop Our Products
          <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        
        {/* Trust Badge */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">100% Natural</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Factory Direct</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-lime-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Quality Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadytoExperienceQuality;