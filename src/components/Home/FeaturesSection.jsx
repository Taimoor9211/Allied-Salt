import { useNavigate } from "react-router-dom";

const FeaturesSection = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "💎",
      title: "100% Pure Quality",
      description: "Direct from Himalayan mines, no additives or chemicals",
      color: "bg-rose-50",
      iconColor: "text-rose-500"
    },
    {
      icon: "🌿",
      title: "Rich in Minerals",
      description: "Contains 84+ natural minerals essential for your body",
      color: "bg-green-50",
      iconColor: "text-green-500"
    },
    {
      icon: "🏆",
      title: "Award-Winning Taste",
      description: "Enhances the flavor of every dish with its unique profile",
      color: "bg-amber-50",
      iconColor: "text-amber-500"
    },
  ];

  const handleExploreProducts = () => {
    navigate('/products');
  };

  return (
    <section className="py-16 md:py-24 bg-white px-10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium mb-4">
            Our Promise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Why Choose <span className="text-green-600">Allied Salt</span>?
          </h2>
          <p className="text-gray-600 text-lg">
            Discover the benefits that make our salt the preferred choice for families and chefs across Pakistan
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 transform hover:-translate-y-2">
              {/* Feature Icon */}
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-3xl">{feature.icon}</span>
              </div>
              
              {/* Feature Title */}
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              
              {/* Feature Description */}
              <p className="text-gray-600">{feature.description}</p>
              
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-5 rounded-bl-full bg-gradient-to-br from-green-500 to-green-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button 
            onClick={handleExploreProducts} 
            className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Explore Our Products
            <svg 
              className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M14 5l7 7m0 0l-7 7m7-7H3" 
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;