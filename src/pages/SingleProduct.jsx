import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from '../context/CartContext'; // Add this import
import Image from '../assets/image.png';

const SingleProduct = () => {
  const { id } = useParams();
  const { addToCart } = useCart(); // Add this
  const [selectedWeight, setSelectedWeight] = useState("1kg");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  // Mock product data - in real app, you'd fetch this by ID
  const product = {
    id: 1,
    name: "Premium Table Salt",
    description: "Fine grain, 100% pure table salt perfect for daily cooking. Our premium table salt is carefully processed to maintain natural minerals while ensuring perfect texture for all your culinary needs.",
    price: 50,
    weights: [
      { weight: "500g", price: 30 },
      { weight: "1kg", price: 50 },
      { weight: "2kg", price: 90 },
      { weight: "5kg", price: 200 }
    ],
    category: "table",
    image: Image,
    featured: true,
    brand: "Allied Premium",
    inStock: true,
    rating: 4.8,
    reviews: 124,
    features: [
      "100% Pure Himalayan Salt",
      "Fine Grain for Perfect Seasoning", 
      "Rich in Natural Minerals",
      "No Additives or Chemicals",
      "Perfect for Daily Cooking"
    ],
    detailedDescription: `
      Our Premium Table Salt is sourced directly from the pristine Himalayan salt mines of Pakistan. 
      Each crystal is carefully selected and processed to maintain its natural mineral content while 
      achieving the perfect fine grain texture ideal for all your cooking needs.
      
      • 84+ Essential Minerals
      • Natural Pink Hue
      • Fine Grain for Even Distribution
      • No Anti-caking Agents
      • Perfect for Baking, Cooking & Seasoning
    `,
    usage: `
      Ideal for all types of cooking, baking, and seasoning. Use as you would regular table salt. 
      The fine grain ensures even distribution and perfect measurement in all your recipes.
    `,
    storage: "Store in a cool, dry place away from moisture. Keep container tightly closed."
  };

  const relatedProducts = [
    {
      id: 2,
      name: "Himalayan Rock Salt",
      price: 120,
      weight: "1kg",
      image: Image,
      category: "rock"
    },
    {
      id: 3,
      name: "Iodized Salt", 
      price: 45,
      weight: "1kg",
      image: Image,
      category: "table"
    },
    {
      id: 4,
      name: "Black Salt",
      price: 80,
      weight: "500g", 
      image: Image,
      category: "special"
    }
  ];

  const reviews = [
    {
      id: 1,
      name: "Ali Ahmed",
      rating: 5,
      comment: "Best quality salt I've ever used! The purity is noticeable in every grain.",
      date: "2024-01-15",
      location: "Lahore"
    },
    {
      id: 2, 
      name: "Fatima Khan",
      rating: 4,
      comment: "Great for daily cooking. The fine grain makes it perfect for all recipes.",
      date: "2024-01-10",
      location: "Karachi"
    },
    {
      id: 3,
      name: "Usman Raza", 
      rating: 5,
      comment: "Switched to Allied Salt and never looked back. Quality is consistently excellent.",
      date: "2024-01-08",
      location: "Islamabad"
    }
  ];

  const selectedProduct = product.weights.find(w => w.weight === selectedWeight) || product.weights[0];

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  const handleAddToCart = () => {
    addToCart(product, selectedWeight, quantity);
  };

  const StarRating = ({ rating }) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, index) => (
        <span
          key={index}
          className={`text-lg ${
            index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
          }`}
        >
          ⭐
        </span>
      ))}
      <span className="ml-2 text-gray-600">({rating})</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-green-100">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-green-600">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-green-600">Products</Link>
            <span>/</span>
            <span className="text-green-600">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Main Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-3xl p-4 shadow-lg border border-green-100">
                <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 to-emerald-200">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.featured && (
                  <div className="mt-4 flex justify-center">
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Featured Product
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg border border-green-100">
                {/* Category & Brand */}
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {product.category.charAt(0).toUpperCase() + product.category.slice(1)} Salt
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600 font-medium">{product.brand}</span>
                </div>

                {/* Product Name */}
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center space-x-4 mb-6">
                  <StarRating rating={product.rating} />
                  <span className="text-gray-500">({product.reviews} reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-bold text-green-600">
                    Rs {selectedProduct.price}
                  </div>
                  <div className="text-gray-500 text-sm">Per {selectedWeight}</div>
                </div>

                {/* Weight Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Weight:
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {product.weights.map((weightOption) => (
                      <button
                        key={weightOption.weight}
                        onClick={() => setSelectedWeight(weightOption.weight)}
                        className={`px-4 py-2 rounded-xl border-2 font-medium transition-all duration-300 ${
                          selectedWeight === weightOption.weight
                            ? 'border-green-600 bg-green-600 text-white shadow-lg'
                            : 'border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600'
                        }`}
                      >
                        {weightOption.weight}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Quantity:
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-3 font-semibold min-w-[60px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        className="px-4 py-3 text-gray-600 hover:bg-gray-100 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-lg font-semibold text-gray-800">
                      Total: Rs {selectedProduct.price * quantity}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <span>🛒</span>
                    Add to Cart
                  </button>
                  <button className="flex-1 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2">
                    <span>💬</span>
                    WhatsApp Order
                  </button>
                </div>

                {/* Stock Status */}
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="text-green-700 font-medium">
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <span className="text-green-600 text-sm">✓ Free Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-lg border border-green-100 overflow-hidden">
            {/* Tab Headers */}
            <div className="border-b border-gray-200">
              <nav className="flex overflow-x-auto">
                {[
                  { id: "description", label: "Description" },
                  { id: "features", label: "Features" },
                  { id: "reviews", label: `Reviews (${reviews.length})` },
                  { id: "usage", label: "Usage" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 min-w-[120px] px-6 py-4 font-semibold text-center transition-colors ${
                      activeTab === tab.id
                        ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                        : 'text-gray-600 hover:text-green-500 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6 md:p-8">
              {activeTab === "description" && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.detailedDescription}
                  </p>
                </div>
              )}

              {activeTab === "features" && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Features</h3>
                  <ul className="grid md:grid-cols-2 gap-4">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h3>
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                              {review.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800">{review.name}</h4>
                              <p className="text-gray-500 text-sm">{review.location}</p>
                            </div>
                          </div>
                          <StarRating rating={review.rating} />
                        </div>
                        <p className="text-gray-700 mb-2">{review.comment}</p>
                        <span className="text-gray-500 text-sm">{review.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "usage" && (
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Usage & Storage</h3>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Usage Instructions:</h4>
                    <p className="text-gray-700 mb-4 whitespace-pre-line">{product.usage}</p>
                    <h4 className="font-semibold text-gray-800 mb-2">Storage:</h4>
                    <p className="text-gray-700">{product.storage}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-green-100"
              >
                <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-200">
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-1">
                    {relatedProduct.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <div className="text-lg font-bold text-green-600">
                      Rs {relatedProduct.price}
                    </div>
                    <span className="text-gray-500 text-sm">/{relatedProduct.weight}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Bulk Orders?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Contact us for wholesale prices and custom packaging solutions.
          </p>
          <Link 
            to="/contact"
            className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-xl font-bold transition-all duration-300 inline-block"
          >
            Contact for Wholesale
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SingleProduct;