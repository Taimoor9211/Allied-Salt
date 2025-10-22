import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import BannerImage from '../../assets/image1.png';
import {
  StarIcon,
  TrophyIcon,
  ShoppingCartIcon,
  DiamondIcon,
  FactoryIcon,
  LeafIcon,
  HeartIcon,
  MineralIcon,
  ShieldCheckIcon
} from '../../components/Icons.jsx';

const HomeHeroSection = () => {
  const imageRef = useRef(null);

  // 3D hover effect
  useEffect(() => {
    const imageContainer = imageRef.current;
    
    if (!imageContainer) return;
    
    const handleMouseMove = (e) => {
      const { left, top, width, height } = imageContainer.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      
      imageContainer.style.transform = 
        `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale3d(1.05, 1.05, 1.05)`;
      
      imageContainer.style.boxShadow = `
        ${-x * 15}px ${-y * 15}px 30px rgba(0, 100, 80, 0.1), 
        0 10px 30px rgba(0, 0, 0, 0.2)
      `;
    };
    
    const handleMouseLeave = () => {
      imageContainer.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale3d(1, 1, 1)';
      imageContainer.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    };
    
    imageContainer.addEventListener('mousemove', handleMouseMove);
    imageContainer.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      imageContainer.removeEventListener('mousemove', handleMouseMove);
      imageContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);


  return (
    <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 py-12 lg:py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-200 rounded-full opacity-40 blur-xl"></div>
        <div className="absolute top-1/2 -right-10 w-24 h-24 bg-emerald-200 rounded-full opacity-30 blur-lg"></div>
        <div className="absolute bottom-10 left-1/4 w-20 h-20 bg-lime-200 rounded-full opacity-40 blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Mobile & Tablet: Stacked Layout */}
        <div className="lg:hidden">
          {/* Image with 3D Effect - Top on Mobile */}
          <div className="relative mb-10 max-w-md mx-auto">
            <div 
              ref={imageRef}
              className="transition-all duration-300 ease-out transform"
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              <div className="w-full p-2 bg-gradient-to-r from-emerald-300/20 to-green-300/20 rounded-xl">
                <img 
                  src={BannerImage} 
                  alt="Premium Himalayan Salt"
                  className="w-full h-96 object-contain drop-shadow-[0_20px_20px_rgba(0,120,80,0.25)]"
                  style={{ 
                    filter: 'drop-shadow(0px 10px 15px rgba(0, 100, 50, 0.3))',
                    transformStyle: 'preserve-3d',
                    transform: 'translateZ(40px)'
                  }}
                />
              </div>
            </div>

            {/* Floating Badges */}
            <div className="absolute -top-3 -left-3 bg-white rounded-2xl p-2 shadow-lg border border-green-100">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-lg font-bold text-green-600">
                  <StarIcon />
                  <span>4.9</span>
                </div>
                <div className="text-xs text-gray-600 font-medium">Rating</div>
              </div>
            </div>
            
            <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl p-2 shadow-lg">
              <div className="text-center">
                <div className="flex justify-center">
                  <FactoryIcon />
                </div>
                <div className="text-xs opacity-90">Direct</div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-green-200 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <TrophyIcon />
              <span className="ml-1">Trusted Since 2010</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Pure Natural 
              <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text block mt-1">
                Himalayan Salt
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-700 mb-6 leading-relaxed max-w-md mx-auto">
              Direct from the heart of Pakistan's salt mines. Experience the finest quality 
              salt enriched with 84+ natural minerals for your family's health.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <Link 
                to="/products"
                className="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-bold text-base transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <ShoppingCartIcon />
                <span>Shop Premium Salt</span>
              </Link>
              <Link 
                to="/about"
                className="group border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-6 py-3 rounded-xl font-bold text-base transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                <DiamondIcon />
                <span>Our Story</span>
              </Link>
            </div>
            
            {/* Trust Stats */}
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-xl font-bold text-green-600">
                  <HeartIcon />
                  <span>10K+</span>
                </div>
                <div className="text-sm text-gray-600">Happy Families</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-xl font-bold text-green-600">
                  <MineralIcon />
                  <span>84+</span>
                </div>
                <div className="text-sm text-gray-600">Natural Minerals</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-xl font-bold text-green-600">
                  <ShieldCheckIcon />
                  <span>100%</span>
                </div>
                <div className="text-sm text-gray-600">Pure Quality</div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: Side by Side */}
        <div className="hidden lg:grid grid-cols-2 gap-12 items-center">
          {/* Text Content - Left */}
          <div className="max-w-xl">
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-green-200 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <TrophyIcon />
              <span className="ml-1">Premium Quality Since 2010</span>
            </div>
            
            <h1 className="text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Pure Natural 
              <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text block mt-2">
                Himalayan Salt
              </span>
            </h1>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Direct from the heart of Pakistan's salt mines. Experience the finest quality 
              salt enriched with 84+ natural minerals for your family's health and wellbeing.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-row gap-4 mb-10">
              <Link 
                to="/products"
                className="group bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center gap-3"
              >
                <ShoppingCartIcon />
                <span>Shop Premium Salt</span>
              </Link>
              <Link 
                to="/about"
                className="group border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3"
              >
                <DiamondIcon />
                <span>Our Story</span>
              </Link>
            </div>
            
            {/* Trust Stats */}
            <div className="flex gap-10 mt-4">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-2xl font-bold text-green-600">
                  <HeartIcon />
                  <span>10K+</span>
                </div>
                <div className="text-sm text-gray-600">Happy Families</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-2xl font-bold text-green-600">
                  <MineralIcon />
                  <span>84+</span>
                </div>
                <div className="text-sm text-gray-600">Natural Minerals</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-2xl font-bold text-green-600">
                  <ShieldCheckIcon />
                  <span>100%</span>
                </div>
                <div className="text-sm text-gray-600">Pure Quality</div>
              </div>
            </div>
          </div>
          
          {/* Image with 3D Effect - Right */}
          <div className="relative pl-6">
            <div 
              ref={imageRef}
              className="transition-all duration-300 ease-out transform cursor-pointer"
              style={{
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              <div className="w-full p-4 bg-gradient-to-br from-emerald-300/10 to-green-300/10 rounded-2xl">
                <img 
                  src={BannerImage} 
                  alt="Premium Himalayan Salt"
                  className="w-full h-auto object-contain"
                  style={{ 
                    filter: 'drop-shadow(0px 20px 30px rgba(0, 100, 50, 0.35))',
                    transformStyle: 'preserve-3d',
                    transform: 'translateZ(60px)'
                  }}
                />
              </div>
              
              {/* 3D Floating Elements */}
              <div 
                className="absolute top-1/4 -left-6 bg-white p-3 rounded-2xl shadow-xl"
                style={{ transform: 'translateZ(100px)' }}
              >
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold text-green-600">
                    <StarIcon />
                    <span>4.9</span>
                  </div>
                  <div className="text-xs text-gray-600">Customer Rating</div>
                </div>
              </div>
              
              <div 
                className="absolute bottom-1/4 -right-4 bg-gradient-to-r from-green-500 to-emerald-500 p-3 rounded-2xl text-white shadow-xl"
                style={{ transform: 'translateZ(80px)' }}
              >
                <div className="text-center">
                  <div className="flex justify-center">
                    <FactoryIcon />
                  </div>
                  <div className="text-xs">Factory Direct</div>
                </div>
              </div>
              
              <div 
                className="absolute top-2/3 left-1/4 bg-white p-2 rounded-2xl shadow-xl"
                style={{ transform: 'translateZ(120px)' }}
              >
                <div className="flex items-center gap-2 text-emerald-700">
                  <LeafIcon />
                  <span className="text-sm font-medium">100% Natural</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 hidden lg:block">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
          <path fill="#ffffff" fillOpacity="1" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HomeHeroSection;