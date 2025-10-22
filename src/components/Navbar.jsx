import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const profileRef = useRef(null);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Products', href: '/products', current: location.pathname === '/products' },
    { name: 'About', href: '/about', current: location.pathname === '/about' },
    { name: 'Contact', href: '/contact', current: location.pathname === '/contact' },
  ];

  const profileMenu = [
    { name: 'My Profile', href: '/profile' },
    { name: 'Orders', href: '/orders' },
    { name: 'Settings', href: '/settings' },
    { name: 'Logout', href: '/logout' },
  ];

  // Cart icon component to avoid repetition
  const CartIcon = ({ className = "w-6 h-6" }) => (
    <svg 
      className={className} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
      />
    </svg>
  );

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link 
              to="/" 
              onClick={handleScrollToTop} 
              className="flex items-center space-x-3"
            >
              <div className="relative">
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg">
                  <span className="text-white text-2xl">🧂</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
                  Allied Salt
                </span>
                <span className="text-xs text-emerald-600 font-medium">Pure Himalayan Salt</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={handleScrollToTop}
                  className={`relative px-6 py-3 text-lg font-medium transition-all duration-300 rounded-xl ${
                    item.current
                      ? 'text-white bg-gradient-to-r from-emerald-500 to-green-500 shadow-lg'
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Cart Icon with Counter */}
              <Link 
                to="/cart" 
                onClick={handleScrollToTop}
                className="relative p-3 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 group"
              >
                <CartIcon className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Profile Avatar with Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none"
                  aria-label="User profile"
                  aria-expanded={isProfileOpen}
                >
                  <span className="font-semibold text-sm">U</span>
                </button>

                {/* Profile Dropdown Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-emerald-100 py-2 z-50">
                    <div className="px-4 py-3 border-b border-emerald-50">
                      <p className="text-sm font-semibold text-gray-900">User Name</p>
                      <p className="text-sm text-gray-500 truncate">user@example.com</p>
                    </div>
                    {profileMenu.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => {
                          setIsProfileOpen(false);
                          handleScrollToTop();
                        }}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-200"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/923709171729" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-6 py-3 rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span className="text-lg">💬</span>
                <span className="font-semibold">Order Now</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span className="text-2xl">{isMenuOpen ? '✕' : '☰'}</span>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMenuOpen && (
            <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-emerald-100 py-4 rounded-b-2xl">
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleScrollToTop();
                    }}
                    className={`mx-4 px-4 py-3 text-lg font-medium rounded-xl transition-all duration-300 ${
                      item.current
                        ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Profile Links */}
                <div className="mx-4 px-4 py-3 border-t border-emerald-100 mt-2 pt-4">
                  <p className="text-sm font-semibold text-gray-500 mb-2">Account</p>
                  {profileMenu.slice(0, 3).map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleScrollToTop();
                      }}
                      className="block px-2 py-2 text-gray-700 hover:text-emerald-600 transition-all duration-200"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                
                {/* Mobile Action Buttons */}
                <div className="flex space-x-3 px-4 pt-4 border-t border-emerald-100 mt-2">
                  <a 
                    href="https://wa.me/923709171729"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-4 py-3 rounded-xl transition-all duration-300 shadow-lg"
                  >
                    <span>💬</span>
                    <span className="font-medium">Order</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Floating Cart Button for mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <Link 
          to="/cart"
          onClick={handleScrollToTop}
          className="relative flex items-center justify-center w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group"
        >
          <CartIcon className="w-7 h-7 group-hover:scale-110 transition-transform duration-200" />
          
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-7 h-7 flex items-center justify-center font-bold shadow-lg border-2 border-white">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>
      </div>
    </>
  );
};

export default Navbar;