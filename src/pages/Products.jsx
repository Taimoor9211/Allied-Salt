import { Link, useLocation } from "react-router-dom";
import { useCart } from '../context/CartContext'; // Add this import
import Image from '../assets/image.png';
import React, { useState, useEffect } from "react";

const Products = () => {
  const location = useLocation();
  const { addToCart } = useCart(); // Add this
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('name');

  const products = [
    {
      id: 1,
      name: "Premium Table Salt",
      description: "Fine grain, 100% pure table salt perfect for daily cooking",
      price: 50,
      weight: "1kg",
      category: "table",
      image: Image, // Fixed: removed curly braces
      featured: true,
      brand: "Allied Premium"
    },
    {
      id: 2,
      name: "Himalayan Rock Salt",
      description: "Natural pink salt with 84+ essential minerals",
      price: 120,
      weight: "1kg",
      category: "rock",
      image: Image, // Using your image for all products
      featured: true,
      brand: "Himalayan Pure"
    },
    {
      id: 3,
      name: "Iodized Salt",
      description: "Fortified with iodine for better health",
      price: 45,
      weight: "1kg",
      category: "table",
      image: Image,
      featured: false,
      brand: "Allied Premium"
    },
    {
      id: 4,
      name: "Black Salt (Kala Namak)",
      description: "Traditional black salt with distinctive flavor",
      price: 80,
      weight: "500g",
      category: "special",
      image: Image,
      featured: false,
      brand: "Traditional"
    },
    {
      id: 5,
      name: "Industrial Salt Pack",
      description: "Bulk packaging for restaurants and businesses",
      price: 400,
      weight: "25kg",
      category: "industrial",
      image: Image,
      featured: false,
      brand: "Allied Industrial"
    },
    {
      id: 6,
      name: "Sendha Namak",
      description: "Pure crystal salt for fasting and special diets",
      price: 95,
      weight: "1kg",
      category: "special",
      image: Image,
      featured: false,
      brand: "Traditional"
    },
    {
      id: 7,
      name: "Fine Table Salt",
      description: "Extra fine grain for perfect seasoning",
      price: 55,
      weight: "1kg",
      category: "table",
      image: Image,
      featured: false,
      brand: "Allied Premium"
    },
    {
      id: 8,
      name: "Rock Salt Large Crystals",
      description: "Large natural crystals for grinders",
      price: 150,
      weight: "1kg",
      category: "rock",
      image: Image,
      featured: true,
      brand: "Himalayan Pure"
    },
    {
      id: 9,
      name: "Sea Salt",
      description: "Natural sea salt with trace minerals",
      price: 75,
      weight: "500g",
      category: "special",
      image: Image,
      featured: false,
      brand: "Coastal"
    },
    {
      id: 10,
      name: "Industrial Bulk Salt",
      description: "50kg pack for manufacturing",
      price: 700,
      weight: "50kg",
      category: "industrial",
      image: Image,
      featured: false,
      brand: "Allied Industrial"
    },
    {
      id: 11,
      name: "Low Sodium Salt",
      description: "Perfect for blood pressure patients",
      price: 110,
      weight: "1kg",
      category: "special",
      image: Image,
      featured: true,
      brand: "Health Plus"
    },
    {
      id: 12,
      name: "Cooking Salt",
      description: "All-purpose cooking salt",
      price: 40,
      weight: "1kg",
      category: "table",
      image: Image,
      featured: false,
      brand: "Allied Premium"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'table', name: 'Table Salt' },
    { id: 'rock', name: 'Rock Salt' },
    { id: 'special', name: 'Special Salts' },
    { id: 'industrial', name: 'Industrial' }
  ];

  const brands = [
    { id: 'all', name: 'All Brands' },
    { id: 'Allied Premium', name: 'Allied Premium' },
    { id: 'Himalayan Pure', name: 'Himalayan Pure' },
    { id: 'Traditional', name: 'Traditional' },
    { id: 'Allied Industrial', name: 'Allied Industrial' },
    { id: 'Health Plus', name: 'Health Plus' },
    { id: 'Coastal', name: 'Coastal' }
  ];

  // Handle category selection from navigation
  useEffect(() => {
    if (location.state?.selectedCategory) {
      setSelectedCategory(location.state.selectedCategory);
      setPage(1);
    }
  }, [location.state]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange([0, 500]);
    setSortBy('name');
    setPage(1);
  };

  // Filter and sort products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || 
                         product.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  // Pagination
  const productsPerPage = 8;
  const pageCount = Math.ceil(sortedProducts.length / productsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage
  );

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter Section Component
  const FilterSection = () => (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Filters</h3>
        <button
          onClick={handleResetFilters}
          className="text-green-600 hover:text-green-700 text-sm font-semibold"
        >
          Reset All
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Price Range: Rs {priceRange[0]} - Rs {priceRange[1]}
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="500"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
            className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-600"
          />
          <input
            type="range"
            min="0"
            max="500"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-600"
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>Rs 0</span>
          <span>Rs 500</span>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
        <div className="space-y-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category.id
                  ? 'bg-green-100 text-green-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="name">Name (A-Z)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
        </select>
      </div>
    </div>
  );

   // Product Card Component - UPDATED
  const ProductCard = ({ product }) => {
    const handleAddToCart = () => {
      addToCart(product, product.weight, 1);
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-green-100">
        {/* Product Image */}
        <div className="h-48 bg-gradient-to-br from-green-100 to-emerald-200 flex items-center justify-center relative overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.featured && (
            <div className="absolute top-3 right-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
          
          <div className="flex justify-between items-center mb-3">
            <div>
              <span className="text-xl font-bold text-green-600">Rs {product.price}</span>
              <span className="text-gray-500 text-sm ml-1">/{product.weight}</span>
            </div>
            <div className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</div>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleAddToCart} // Updated to use handleAddToCart
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold text-sm transition duration-300"
            >
              Add to Cart
            </button>
            <Link 
              to={`/product/${product.id}`} // This will now work with routing
              className="px-3 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-xl font-semibold text-sm transition duration-300 flex items-center justify-center"
            >
              👁️
            </Link>
          </div>
        </div>
      </div>
    );
  };

  // Pagination Component
  const Pagination = () => (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => pageHandler(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
      >
        ← Previous
      </button>
      
      {[...Array(pageCount)].map((_, index) => (
        <button
          key={index + 1}
          onClick={() => pageHandler(index + 1)}
          className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
            page === index + 1
              ? 'bg-green-600 text-white'
              : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {index + 1}
        </button>
      ))}
      
      <button
        onClick={() => pageHandler(page + 1)}
        disabled={page === pageCount}
        className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
      >
        Next →
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-green-50 px-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Premium Quality Salt for Every Need
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Header with Stats */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedCategory === 'all' ? 'All Products' : `${categories.find(c => c.id === selectedCategory)?.name}`}
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
            
            {/* Mobile Filter Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition-colors hover:bg-green-700"
              >
                <span>⚙️</span>
                Filters
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filter Section - Mobile Overlay */}
            {showFilters && (
              <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                onClick={() => setShowFilters(false)}
              />
            )}
            
            {/* Filter Section */}
            <div className={`lg:w-1/4 ${showFilters ? 'fixed top-0 left-0 w-80 h-full bg-white z-50 p-6 overflow-y-auto' : 'hidden lg:block'}`}>
              {showFilters && (
                <div className="flex justify-between items-center mb-6 lg:hidden">
                  <h3 className="text-lg font-bold text-gray-800">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-2xl text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>
              )}
              <FilterSection />
            </div>

            {/* Products Grid */}
            <div className="lg:w-3/4">
              {/* Results Info */}
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600 text-sm">
                  {paginatedProducts.length} products showing
                </p>
                <div className="text-sm text-gray-600">
                  Page {page} of {pageCount || 1}
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {paginatedProducts.length > 0 ? (
                  paginatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                    <p className="text-gray-600 mb-4">Try adjusting your filters</p>
                    <button
                      onClick={handleResetFilters}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-semibold transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {pageCount > 1 && <Pagination />}
            </div>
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

export default Products;