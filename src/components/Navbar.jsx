import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  UserIcon, 
  SettingsIcon, 
  LogOutIcon, 
  PackageIcon,
  ChevronDownIcon,
  XIcon,
  MenuIcon
} from './Icons';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const profileRef = useRef(null);
  const sidebarRef = useRef(null);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp function
  const handleWhatsAppClick = () => {
    const phoneNumber = '923709171729';
    const message = 'Hello! I would like to order salt products from Allied Salt.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsSidebarOpen(false);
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
    { name: 'My Profile', href: '/profile', icon: UserIcon },
    { name: 'My Orders', href: '/order', icon: PackageIcon },
    { name: 'Settings', href: '/settings', icon: SettingsIcon },
    { name: 'Logout', href: '/logout', icon: LogOutIcon },
  ];

  // Cart icon component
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

  // WhatsApp Icon component
  const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.18-1.24-6.169-3.495-8.418"/>
    </svg>
  );

  return (
    <>
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-40 border-b border-emerald-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
    <div className="flex justify-between items-center py-4">
      
      {/* Left Side - Mobile Menu Button (Hidden on desktop) */}
      <div className="lg:hidden flex items-center">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
          aria-label="Open menu"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Center - Logo (Centered on SM/MD, Left on Desktop) */}
      <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
        <Link 
          to="/" 
          onClick={handleScrollToTop} 
          className="flex items-center space-x-3 group"
        >
          <div className="relative">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <span className="text-white text-xl sm:text-2xl">🧂</span>
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
              Allied Salt
            </span>
            <span className="text-xs text-emerald-600 font-medium hidden sm:block">Pure Himalayan Salt</span>
          </div>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            onClick={handleScrollToTop}
            className={`relative px-6 py-3 text-lg font-medium transition-all duration-300 rounded-xl group ${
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
      <div className="flex items-center space-x-3">
        
        {/* Cart Icon with Counter - Always visible */}
        <Link 
          to="/cart" 
          onClick={handleScrollToTop}
          className="relative p-2 sm:p-3 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all duration-300 group"
        >
          <CartIcon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-200" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center font-bold shadow-lg animate-bounce">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>

        {/* Desktop Only Elements - Hidden on mobile */}
        <div className="hidden lg:flex items-center space-x-3">
          {/* Profile Avatar with Enhanced Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 transition-all duration-300 hover:shadow-lg group"
              aria-label="User profile"
              aria-expanded={isProfileOpen}
            >
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-500 text-white rounded-full shadow-lg">
                <span className="font-semibold text-sm">U</span>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-emerald-600">
                User
              </span>
              <ChevronDownIcon className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Enhanced Profile Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden z-50 animate-fadeIn">
                {/* Header Section */}
                <div className="bg-gradient-to-r from-emerald-50 to-green-50 px-6 py-4 border-b border-emerald-100">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 text-white rounded-xl shadow-lg">
                      <span className="font-semibold text-lg">U</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">Muhammad Ali</p>
                      <p className="text-xs text-emerald-600 font-medium truncate">Premium Member</p>
                      <p className="text-xs text-gray-500 truncate mt-1">ali@alliedsalt.com</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  {profileMenu.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => {
                        setIsProfileOpen(false);
                        handleScrollToTop();
                      }}
                      className="flex items-center space-x-3 px-6 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-center w-8 h-8 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors duration-200">
                        <item.icon className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Last login: Today</span>
                    <span className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Online</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-6 py-3 rounded-xl text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 group"
          >
            <WhatsAppIcon className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
            <span className="font-semibold">Order Now</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</nav>

      {/* Left Sidebar for Mobile */}
      {isSidebarOpen && (
        <>
          {/* Backdrop */}
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300" />
          
          {/* Sidebar */}
          <div 
            ref={sidebarRef}
            className="lg:hidden fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out animate-slideInLeft"
          >
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-6 border-b border-emerald-100 bg-gradient-to-r from-emerald-50 to-green-50">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 text-white rounded-xl shadow-lg">
                  <span className="text-xl">🧂</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Allied Salt</p>
                  <p className="text-xs text-emerald-600">Pure Himalayan Salt</p>
                </div>
              </div>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="p-2 rounded-xl text-gray-500 hover:text-emerald-600 hover:bg-white transition-all duration-300"
              >
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Sidebar Content */}
            <div className="h-full overflow-y-auto">
              {/* User Profile Section */}
              <div className="p-6 border-b border-emerald-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 text-white rounded-full shadow-lg">
                    <span className="font-semibold">U</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">Muhammad Ali</p>
                    <p className="text-xs text-emerald-600">Premium Member</p>
                    <p className="text-xs text-gray-500 mt-1">ali@alliedsalt.com</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {profileMenu.slice(0, 2).map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => {
                        setIsSidebarOpen(false);
                        handleScrollToTop();
                      }}
                      className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-all duration-200"
                    >
                      <item.icon className="w-4 h-4 text-emerald-600" />
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Navigation</p>
                <div className="space-y-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => {
                        setIsSidebarOpen(false);
                        handleScrollToTop();
                      }}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        item.current
                          ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                      }`}
                    >
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Additional Links */}
              <div className="p-4 border-t border-emerald-100">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Account</p>
                <div className="space-y-1">
                  {profileMenu.slice(2).map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => {
                        setIsSidebarOpen(false);
                        handleScrollToTop();
                      }}
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-all duration-200"
                    >
                      <item.icon className="w-4 h-4 text-emerald-600" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 border-t border-emerald-100">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white px-6 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl mb-3"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span className="font-semibold">Order on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.3s ease-out;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;