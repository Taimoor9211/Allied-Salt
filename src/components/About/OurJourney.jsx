import React from 'react';
import { TargetIcon, VisionIcon, CalendarIcon, HeartIcon, ShieldCheckIcon } from '../../components/Icons';
import Image1 from '../../assets/image.png';

const OurJourney = () => {
  return (
    <div className=" px-10">
      {/* Our Story */}
      <section className="py-10 md:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Content Side */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-green-50">
                <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
                  Our <span className="text-green-600">Journey</span> of Excellence
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Founded in 2010, Allied Salt began as a small family business with a simple mission: 
                  to provide pure, high-quality Himalayan salt to Pakistani households. 
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Today, we've grown into one of Pakistan's most trusted salt producers, 
                  serving thousands of families across the nation while maintaining our 
                  commitment to quality and purity.
                </p>
                
                {/* Stats */}
                <div className="flex flex-wrap gap-6 mt-8">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center shadow-lg border border-green-100 flex-1 min-w-[120px]">
                    <div className="flex justify-center mb-2">
                      <CalendarIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">14+</div>
                    <div className="text-gray-600 text-sm font-medium">Years Experience</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center shadow-lg border border-green-100 flex-1 min-w-[120px]">
                    <div className="flex justify-center mb-2">
                      <HeartIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">50K+</div>
                    <div className="text-gray-600 text-sm font-medium">Happy Families</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center shadow-lg border border-green-100 flex-1 min-w-[120px]">
                    <div className="flex justify-center mb-2">
                      <ShieldCheckIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">100%</div>
                    <div className="text-gray-600 text-sm font-medium">Pure Quality</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Image Grid Side */}
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6">
                <div className="group relative bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl h-48 shadow-xl transform rotate-3 hover:rotate-0 transition-all duration-500 overflow-hidden">
                  <img 
                    src={Image1} 
                    alt="Allied Salt Production" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="group relative bg-gradient-to-br from-emerald-400 to-green-500 rounded-3xl h-48 shadow-xl transform -rotate-2 mt-8 hover:rotate-0 transition-all duration-500 overflow-hidden">
                  <img 
                    src={Image1} 
                    alt="Himalayan Salt Quality" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="group relative bg-gradient-to-br from-lime-400 to-green-400 rounded-3xl h-48 shadow-xl transform rotate-2 hover:rotate-0 transition-all duration-500 overflow-hidden">
                  <img 
                    src={Image1} 
                    alt="Salt Mining Process" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="group relative bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl h-48 shadow-xl transform -rotate-3 mt-8 hover:rotate-0 transition-all duration-500 overflow-hidden">
                  <img 
                    src={Image1} 
                    alt="Pure Salt Crystals" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              
              {/* Image Caption */}
              <div className="text-center mt-6">
                <p className="text-gray-600 text-sm italic">
                  Our commitment to quality shines through in every crystal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-6 md:py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold mb-4">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Our <span className="text-green-600">Mission</span> & <span className="text-emerald-600">Vision</span>
            </h2>
            <p className="text-lg text-gray-600">
              Driving excellence in every aspect of our business
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
            {/* Mission */}
            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 md:p-10 text-center shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-200 rounded-full -translate-y-12 translate-x-12 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-emerald-200 rounded-full translate-y-8 -translate-x-8 opacity-20"></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <TargetIcon className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To provide every Pakistani household with 100% pure, mineral-rich Himalayan salt 
                  at affordable prices while maintaining the highest quality standards.
                </p>
              </div>
            </div>
            
            {/* Vision */}
            <div className="group relative bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 md:p-10 text-center shadow-lg border border-emerald-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 left-0 w-20 h-20 bg-emerald-200 rounded-full -translate-y-10 -translate-x-10 opacity-20"></div>
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-green-200 rounded-full translate-y-10 translate-x-10 opacity-20"></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <VisionIcon className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To become Pakistan's most trusted salt brand, known for purity, quality, 
                  and commitment to customer health and satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurJourney;