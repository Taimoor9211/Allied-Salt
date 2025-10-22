import React from 'react';
import { QuoteIcon, StarIcon, AwardIcon, TrophyIcon, PhoneIcon, MailIcon } from '../../components/Icons';
import OwnerImage from '../../assets/pic.png'; // Add your owner image

const OwnerDetails = () => {
  const ownerDetails = {
    name: "Taimoor Goraya",
    title: "Founder & CEO",
    experience: "15+ Years in Salt Industry",
    image: OwnerImage,
    quote: "Our commitment to purity isn't just a business strategy - it's a promise to every Pakistani family that trusts us with their health.",
    achievements: [
      "Pioneered modern salt processing in Pakistan",
      "Established quality standards for Himalayan salt",
      "Created 200+ local employment opportunities",
      "Expanded to 25+ cities across Pakistan",
      "Introduced sustainable mining practices",
      "Awarded 'Best Salt Producer 2023'"
    ],
    philosophy: "At Allied Salt, we believe that pure salt is not just a commodity, but a essential component of healthy living. Every crystal that leaves our facility carries our family's commitment to quality and trust.",
    contact: {
      email: "taimoorgoraya11@gmail.com",
      phone: "+92 370 9171729"
    },
    stats: [
      { number: "14+", label: "Years in Business" },
      { number: "50K+", label: "Families Served" },
      { number: "25+", label: "Cities Covered" },
      { number: "200+", label: "Jobs Created" }
    ]
  };

  return (
    <div className="min-h-screen py-8 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8 lg:mb-16">
          <span className="inline-block px-4 py-2 lg:px-6 lg:py-3 bg-white/80 backdrop-blur-sm border border-green-200 text-green-700 rounded-full text-xs sm:text-sm font-semibold mb-4 lg:mb-6">
            Meet Our Founder
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-4 lg:mb-6">
            The Vision <span className="text-transparent bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text">Behind</span> The Quality
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Leading Pakistan's salt industry with passion, integrity, and unwavering commitment to quality
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-16 items-start">
          
          {/* Owner Image & Basic Info */}
          <div className="space-y-6 lg:space-y-8">
            {/* Main Owner Card */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-xl border border-green-100">
              <div className="text-center">
                <div className="relative inline-block mb-4 lg:mb-6">
                  <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl mx-auto border-4 border-white">
                    <img 
                      src={ownerDetails.image} 
                      alt={ownerDetails.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <TrophyIcon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" />
                  </div>
                </div>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2">{ownerDetails.name}</h2>
                <p className="text-green-600 text-lg sm:text-xl lg:text-xl font-semibold mb-2 lg:mb-3">{ownerDetails.title}</p>
                <p className="text-gray-500 text-base lg:text-lg mb-4 lg:mb-6">{ownerDetails.experience}</p>
                
                {/* Contact Info */}
                <div className="bg-green-50 rounded-xl lg:rounded-2xl p-3 lg:p-4 mb-4 lg:mb-6">
                  <div className="flex flex-col sm:flex-row justify-center gap-3 lg:gap-4 text-xs sm:text-sm">
                    <a 
                      href={`mailto:${ownerDetails.contact.email}`} 
                      className="flex items-center justify-center gap-2 text-gray-700 hover:text-green-600 transition duration-200"
                    >
                      <MailIcon className="w-4 h-4" />
                      <span className="truncate">{ownerDetails.contact.email}</span>
                    </a>
                    <a 
                      href={`tel:${ownerDetails.contact.phone}`} 
                      className="flex items-center justify-center gap-2 text-gray-700 hover:text-green-600 transition duration-200"
                    >
                      <PhoneIcon className="w-4 h-4" />
                      <span>{ownerDetails.contact.phone}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 lg:gap-4 mt-6 lg:mt-8">
                {ownerDetails.stats.map((stat, index) => (
                  <div key={index} className="text-center p-3 lg:p-4 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl lg:rounded-2xl">
                    <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">{stat.number}</div>
                    <div className="text-gray-600 text-xs sm:text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophy Card */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-xl">
              <div className="flex items-start gap-3 lg:gap-4">
                <QuoteIcon className="w-6 h-6 lg:w-8 lg:h-8 text-green-200 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4">Leadership Philosophy</h3>
                  <p className="text-green-100 text-sm lg:text-base leading-relaxed">{ownerDetails.philosophy}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements & Details */}
          <div className="space-y-6 lg:space-y-8">
            {/* Quote Card */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-xl border border-green-100">
              <div className="flex items-start gap-3 lg:gap-4 mb-4 lg:mb-6">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-100 rounded-xl lg:rounded-2xl flex items-center justify-center flex-shrink-0">
                  <QuoteIcon className="w-5 h-5 lg:w-6 lg:h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2 lg:mb-3">Founder's Message</h3>
                  <p className="text-gray-600 text-sm lg:text-base leading-relaxed italic">"{ownerDetails.quote}"</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl lg:rounded-3xl p-6 lg:p-8 shadow-xl border border-green-100">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-4 lg:mb-6 flex items-center gap-2 lg:gap-3">
                <AwardIcon className="w-6 h-6 lg:w-8 lg:h-8 text-green-600" />
                Key Achievements
              </h3>
              <div className="space-y-3 lg:space-y-4">
                {ownerDetails.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-2 lg:gap-3 p-3 lg:p-4 bg-green-50 rounded-xl lg:rounded-2xl hover:bg-green-100 transition duration-200">
                    <StarIcon className="w-4 h-4 lg:w-5 lg:h-5 text-green-500 mt-0.5 lg:mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm lg:text-base">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Journey */}
            <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-xl">
              <h3 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4">The Journey</h3>
              <div className="space-y-2 lg:space-y-3 text-green-100 text-sm lg:text-base">
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-200 rounded-full mt-2 flex-shrink-0"></span>
                  Starting from a small family business in 2010 with just 5 employees...
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-200 rounded-full mt-2 flex-shrink-0"></span>
                  Built relationships with local miners in Khewra...
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-200 rounded-full mt-2 flex-shrink-0"></span>
                  Introduced modern quality control processes...
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-green-200 rounded-full mt-2 flex-shrink-0"></span>
                  Expanded nationwide while maintaining family values...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-8 lg:mt-16">
          <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-green-200 text-green-700 px-4 py-3 lg:px-6 lg:py-4 rounded-xl lg:rounded-2xl text-sm lg:text-lg font-semibold shadow-lg">
            <span className="w-2 h-2 lg:w-3 lg:h-3 bg-green-500 rounded-full mr-2 lg:mr-3 animate-pulse"></span>
            Family-Owned Business Since 2010 • Trusted Nationwide
          </div>
        </div>

      </div>
    </div>
  );
};

export default OwnerDetails;