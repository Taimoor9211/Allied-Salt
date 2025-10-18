import React from 'react';
import { Link } from 'react-router-dom';
import BannerImage from '../../assets/image1.png';

const HomeHeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 py-8 md:py-12 lg:py-20 overflow-hidden px-10">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-200 rounded-full opacity-40 blur-xl"></div>
        <div className="absolute top-1/2 -right-10 w-24 h-24 bg-emerald-200 rounded-full opacity-30 blur-lg"></div>
        <div className="absolute bottom-10 left-1/4 w-20 h-20 bg-lime-200 rounded-full opacity-40 blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Mobile & Tablet: Image First */}
        <div className="lg:hidden">
          {/* Image Section - Top on Mobile/Tablet */}
          <div className="relative mb-8 md:mb-12">
            <div className="relative max-w-md mx-auto">
              {/* Floating Container */}
              <div className="relative">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl blur-2xl transform scale-105"></div>
                
                {/* Main Image Container */}
                <div className="relative bg-gradient-to-br from-white to-green-50 rounded-3xl p-3 md:p-4 shadow-2xl border border-green-100">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img 
                      src={BannerImage} 
                      alt="Premium Himalayan Salt"
                      className="w-full h-64 md:h-80 object-cover"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-3 -left-3 bg-white rounded-2xl p-2 shadow-2xl border border-green-100">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">⭐ 4.9</div>
                    <div className="text-xs text-gray-600 font-medium">Rating</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-2 shadow-2xl">
                  <div className="text-center">
                    <div className="text-lg font-bold">🏭</div>
                    <div className="text-xs opacity-90">Direct</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content - Below Image on Mobile/Tablet */}
          <div className="text-center">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              🏆 Trusted Since 2010
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Pure Natural 
              <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text block">
                Himalayan Salt
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed">
              Direct from the heart of Pakistan's salt mines. Experience the finest quality 
              salt enriched with 84+ natural minerals for your family's health.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link 
                to="/products"
                className="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-bold text-base md:text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <span className="group-hover:scale-110 transition-transform">🛒</span>
                Shop Premium Salt
              </Link>
              <Link 
                to="/about"
                className="group border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-6 py-3 rounded-xl font-bold text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                <span className="group-hover:scale-110 transition-transform">💎</span>
                Our Story
              </Link>
            </div>
            
            {/* Trust Stats */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-green-600">10K+</div>
                <div className="text-xs md:text-sm text-gray-600">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-green-600">84+</div>
                <div className="text-xs md:text-sm text-gray-600">Natural Minerals</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-green-600">100%</div>
                <div className="text-xs md:text-sm text-gray-600">Pure Quality</div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: Side by Side */}
        <div className="hidden lg:flex flex-row items-center gap-12 xl:gap-20">
          {/* Text Content - Left on Desktop */}
          <div className="lg:w-1/2 text-left">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              🏆 Trusted Since 2010
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Pure Natural 
              <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text block">
                Himalayan Salt
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-700 mb-8 leading-relaxed">
              Direct from the heart of Pakistan's salt mines. Experience the finest quality 
              salt enriched with 84+ natural minerals for your family's health.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-row gap-4 justify-start mb-8">
              <Link 
                to="/products"
                className="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">🛒</span>
                Shop Premium Salt
              </Link>
              <Link 
                to="/about"
                className="group border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 backdrop-blur-sm"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">💎</span>
                Our Story
              </Link>
            </div>
            
            {/* Trust Stats */}
            <div className="flex flex-wrap justify-start gap-6 xl:gap-8">
              <div className="text-center">
                <div className="text-2xl xl:text-3xl font-bold text-green-600">10K+</div>
                <div className="text-sm text-gray-600">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="text-2xl xl:text-3xl font-bold text-green-600">84+</div>
                <div className="text-sm text-gray-600">Natural Minerals</div>
              </div>
              <div className="text-center">
                <div className="text-2xl xl:text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600">Pure Quality</div>
              </div>
            </div>
          </div>
          
          {/* Image Section - Right on Desktop */}
          <div className="lg:w-1/2 relative">
            <div className="relative max-w-none">
              {/* Floating Container */}
              <div className="relative">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-3xl blur-2xl transform scale-105"></div>
                
                {/* Main Image Container */}
                <div className="relative bg-gradient-to-br from-white to-green-50 rounded-3xl p-4 shadow-2xl border border-green-100 transform hover:scale-[1.02] transition-all duration-500">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img 
                      src={BannerImage} 
                      alt="Premium Himalayan Salt"
                      className="w-full h-96 xl:h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-3 shadow-2xl border border-green-100 transform hover:scale-110 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">⭐ 4.9</div>
                    <div className="text-xs text-gray-600 font-medium">Rating</div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-3 shadow-2xl transform hover:scale-110 transition-all duration-300">
                  <div className="text-center">
                    <div className="text-xl font-bold">🏭</div>
                    <div className="text-xs opacity-90">Direct Source</div>
                  </div>
                </div>

                {/* Top Right Badge */}
                <div className="absolute top-6 -right-4 bg-yellow-500 text-white rounded-xl px-3 py-2 shadow-lg rotate-3">
                  <div className="text-center">
                    <div className="text-sm font-bold">Best</div>
                    <div className="text-xs">Quality</div>
                  </div>
                </div>
              </div>

              {/* Background Decorative Circles */}
              <div className="absolute -z-10 -bottom-6 -left-6 w-24 h-24 bg-green-200 rounded-full opacity-40"></div>
              <div className="absolute -z-10 top-1/2 -right-6 w-20 h-20 bg-emerald-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration - Desktop Only */}
      <div className="absolute bottom-0 left-0 right-0 hidden lg:block">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
          <path fill="#ffffff" fillOpacity="1" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HomeHeroSection;