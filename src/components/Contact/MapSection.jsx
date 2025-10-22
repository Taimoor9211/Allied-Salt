import React from "react";
import Map from "../../assets/Map.png"; // Ensure this path is correct

const MapSection = () => {
  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent mb-4">
              Find Our Location
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visit our salt factory in the heart of Khewra Salt Mines, the
              world's second largest salt mine.
            </p>
          </div>

          {/* Map Image */}
          <div className="flex justify-center ">
            <div className="relative group w-full lg:w-6xl">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-500 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden transform group-hover:scale-[1.02] transition duration-500">
                <img
                  src={Map}
                  alt="Allied Salt Factory Location - Khewra Salt Mines, Pakistan"
                  className="w-full h-64 md:h-96 object-cover"
                />
                {/* Interactive Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-6">
                  <a
                    href="https://www.google.com/maps/dir//32.1576796,72.9980405/@32.157737,72.9975042,18.83z/data=!4m2!4m1!3e0?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 backdrop-blur-sm text-emerald-600 hover:bg-white hover:text-emerald-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
                  >
                    <span role="img" aria-label="Map">
                      🗺️
                    </span>
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Location Marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-red-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-6 w-6 bg-red-500 shadow-lg border-2 border-white">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap shadow-lg">
                    Our Factory
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-red-500 rotate-45"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GPS Coordinates */}
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              GPS Coordinates: 32.6475° N, 73.0106° E • Khewra Salt Mines,
              Punjab, Pakistan
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MapSection;
