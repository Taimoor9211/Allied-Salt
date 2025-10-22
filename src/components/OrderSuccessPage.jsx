import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  CheckIcon, 
  PhoneIcon, 
  TruckIcon, 
  MailIcon, 
  MapPinIcon,
  CalendarIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  ArrowRightIcon,
  DownloadIcon,
  UsersIcon
} from './Icons';

const OrderSuccessPage = () => {
  const location = useLocation();
  const { orderNumber, paymentMethod, amount, customerName } = location.state || {};

  // Auto scroll to top function
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto scroll to top when component mounts
  useEffect(() => {
    handleScrollToTop();
  }, []);

  // Format order number
  const formattedOrderNumber = orderNumber || `ALLIED-${Date.now().toString().slice(-6)}`;

  const nextSteps = [
    {
      icon: PhoneIcon,
      title: 'Order Confirmation Call',
      description: 'We\'ll call you within 24 hours to verify your order details',
      time: 'Within 24 hours'
    },
    {
      icon: CalendarIcon,
      title: 'Order Processing',
      description: 'Your salt products are being prepared and quality checked',
      time: '1-2 days'
    },
    {
      icon: TruckIcon,
      title: 'Out for Delivery',
      description: 'Your order is on the way to your location',
      time: '3-5 days'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Delivery Complete',
      description: 'Your premium salt products are delivered safely',
      time: 'Final step'
    }
  ];

  const getPaymentMethodText = (method) => {
    switch (method) {
      case 'easypaisa': return 'EasyPaisa';
      case 'jazzcash': return 'JazzCash';
      case 'bank': return 'Bank Transfer';
      case 'cod': return 'Cash on Delivery';
      default: return method || 'Cash on Delivery';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-emerald-100 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-emerald-600 to-green-600 px-8 py-12 text-center text-white">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <CheckIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-3">Order Confirmed!</h1>
            <p className="text-emerald-100 text-lg opacity-90">
              Thank you {customerName || 'for your order'}. Your premium salt products are being prepared.
            </p>
          </div>

          {/* Content Section */}
          <div className="p-8">
            {/* Order Summary */}
            <div className="bg-emerald-50 rounded-2xl p-6 mb-8 border border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl border border-emerald-200 flex items-center justify-center mx-auto mb-3">
                    <ShoppingBagIcon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Order Number</p>
                  <p className="text-lg font-bold text-emerald-600">{formattedOrderNumber}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl border border-emerald-200 flex items-center justify-center mx-auto mb-3">
                    <span className="text-lg font-bold text-emerald-600">Rs</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-lg font-bold text-emerald-600">Rs {amount || '0'}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-white rounded-xl border border-emerald-200 flex items-center justify-center mx-auto mb-3">
                    <ShieldCheckIcon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                  <p className="text-lg font-bold text-gray-800">{getPaymentMethodText(paymentMethod)}</p>
                </div>
              </div>
            </div>

            {/* Delivery Timeline */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                <h2 className="text-lg font-bold text-gray-900">What to Expect Next</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {nextSteps.map((step, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-800 text-sm">{step.title}</h3>
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
                            {step.time}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Information */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                <h2 className="text-lg font-bold text-gray-900">Need Help?</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2">
                    <PhoneIcon className="w-4 h-4 text-emerald-600" />
                    Contact Support
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      +92 300 1234567 (Call)
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      +92 300 1234567 (WhatsApp)
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      support@alliedsalt.com
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2">
                    <MapPinIcon className="w-4 h-4 text-emerald-600" />
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      Monday - Saturday: 9AM - 6PM
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      Sunday: 10AM - 4PM
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      24/7 Order Support
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-6 border-t border-gray-200">
              <Link 
                to="/order"
                onClick={handleScrollToTop}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-200 shadow-lg hover:shadow-xl"
              >
                <ShoppingBagIcon className="w-4 h-4" />
                View My Orders
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              
              <Link 
                to="/products"
                onClick={handleScrollToTop}
                className="flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
              >
                Continue Shopping
              </Link>
              
              <button 
                onClick={() => {
                  window.print();
                  handleScrollToTop();
                }}
                className="flex items-center justify-center gap-2 border-2 border-slate-600 text-slate-600 hover:bg-slate-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
              >
                <DownloadIcon className="w-4 h-4" />
                Print Receipt
              </button>
            </div>

            {/* Quick Tip */}
            <div className="text-center mt-6">
              <p className="text-xs text-gray-500">
                A confirmation email has been sent to your registered email address
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info Banner */}
        <div className="mt-6 bg-white rounded-2xl p-4 border border-emerald-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <TruckIcon className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Free Delivery</p>
                <p className="text-xs text-gray-600">On orders above Rs 2,000</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">Quality Guaranteed</p>
              <p className="text-xs text-gray-600">100% Pure Himalayan Salt</p>
            </div>
          </div>
        </div>

        {/* Floating Scroll to Top Button */}
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-30 w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowRightIcon className="w-6 h-6 transform rotate-270" />
        </button>
      </div>
    </div>
  );
};

export default OrderSuccessPage;