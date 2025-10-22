import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  ArrowRightIcon, 
  CheckIcon, 
  TruckIcon, 
  PhoneIcon, 
  MailIcon, 
  MapPinIcon,
  ShieldCheckIcon,
  UsersIcon
} from './Icons';

const PaymentPage = () => {
  const { cartItems, cartTotal, clearCart, createOrder } = useCart();
  const navigate = useNavigate();
  
  const [selectedMethod, setSelectedMethod] = useState('');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    instructions: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'easypaisa',
      name: 'EasyPaisa',
      icon: '📱',
      number: '0312 3456789',
      accountName: 'Allied Salt Company',
      instructions: 'Send payment via EasyPaisa app or visit any EasyPaisa shop.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      id: 'jazzcash',
      name: 'JazzCash',
      icon: '💳',
      number: '0300 1234567',
      accountName: 'Allied Salt',
      instructions: 'Use JazzCash app or visit JazzCash agent.',
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: '🏦',
      number: '1234-5678901-2',
      accountName: 'Allied Salt Company',
      bankName: 'HBL Bank',
      iban: 'PK36HABB0012345678901234',
      instructions: 'Transfer amount to our bank account.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💰',
      instructions: 'Pay cash when you receive your order.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    }
  ];

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedMethod) {
      alert('Please select a payment method');
      return;
    }

    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address || !customerInfo.city) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    try {
      const orderData = {
        items: cartItems,
        total: cartTotal,
        paymentMethod: selectedMethod,
        customerInfo: customerInfo
      };

      const newOrder = createOrder(orderData);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearCart();
      navigate('/order-success', { 
        state: { 
          orderNumber: newOrder.id,
          paymentMethod: selectedMethod,
          amount: cartTotal,
          customerName: customerInfo.name
        }
      });
      
    } catch (error) {
      console.error('Order submission failed:', error);
      alert('Order failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedPayment = paymentMethods.find(method => method.id === selectedMethod);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-green-600 mb-6">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <span className="text-sm font-semibold">SECURE CHECKOUT</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Complete Your Order</h1>
          <p className="text-gray-600 text-lg">Final step to get your premium salt products</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Customer Info & Order Summary */}
          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <span className="font-semibold text-gray-900">Cart</span>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-gray-400" />
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <span className="font-semibold text-gray-900">Information</span>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-gray-400" />
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold border-2 border-green-600">3</div>
                  <span className="font-semibold text-green-600">Payment</span>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <UsersIcon className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900">Delivery Information</h2>
              </div>
              
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={customerInfo.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={customerInfo.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
                      placeholder="+92 300 1234567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={customerInfo.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
                    placeholder="Your city"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address *</label>
                  <textarea
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
                    placeholder="House #, Street, Area, Landmark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Instructions (Optional)</label>
                  <textarea
                    name="instructions"
                    value={customerInfo.instructions}
                    onChange={handleInputChange}
                    rows="2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition duration-200"
                    placeholder="Any special delivery instructions..."
                  />
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <TruckIcon className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
              </div>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.weight}`} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.quantity} × {item.weight}</p>
                    </div>
                    <p className="font-semibold text-green-600">Rs {item.totalPrice}</p>
                  </div>
                ))}
                <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-200">
                  <span>Total Amount</span>
                  <span className="text-green-600">Rs {cartTotal}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods */}
          <div className="space-y-6">
            {/* Payment Methods */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheckIcon className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
              </div>
              
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                      selectedMethod === method.id
                        ? 'border-green-500 bg-green-50 shadow-sm'
                        : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${method.color} flex items-center justify-center text-white text-lg`}>
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-gray-800">{method.name}</h3>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedMethod === method.id
                              ? 'border-green-500 bg-green-500'
                              : 'border-gray-300'
                          }`}>
                            {selectedMethod === method.id && (
                              <CheckIcon className="w-3 h-3 text-white" />
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{method.instructions}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Payment Details */}
              {selectedPayment && selectedPayment.id !== 'cod' && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-3">Payment Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Send Amount:</span>
                      <span className="font-bold text-green-600">Rs {cartTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Number:</span>
                      <span className="font-bold text-gray-800">{selectedPayment.number}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Name:</span>
                      <span className="font-bold text-gray-800">{selectedPayment.accountName}</span>
                    </div>
                    {selectedPayment.bankName && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bank:</span>
                        <span className="font-bold text-gray-800">{selectedPayment.bankName}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handlePaymentSubmit}
                disabled={!selectedMethod || isProcessing}
                className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 rounded-lg font-bold text-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:shadow-none"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing Your Order...
                  </>
                ) : (
                  <>
                    <CheckIcon className="w-5 h-5" />
                    Confirm Order - Rs {cartTotal}
                  </>
                )}
              </button>
            </div>

            {/* Security & Support */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Security Assurance */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900 text-sm">100% Secure Payment</h3>
                </div>
                <p className="text-xs text-gray-600">Your payment information is protected with encryption</p>
              </div>

              {/* Support Info */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <PhoneIcon className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900 text-sm">Need Help?</h3>
                </div>
                <div className="space-y-1 text-xs text-gray-600">
                  <p className="flex items-center gap-2">
                    <PhoneIcon className="w-3 h-3" />
                    +92 300 1234567
                  </p>
                  <p className="flex items-center gap-2">
                    <MailIcon className="w-3 h-3" />
                    support@alliedsalt.com
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Promise */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200 p-5">
              <div className="flex items-start gap-3">
                <TruckIcon className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">Fast Delivery Promise</h3>
                  <p className="text-xs text-gray-600">Your order will be delivered within 2-3 business days to {customerInfo.city || 'your city'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Cart Link */}
        <div className="text-center mt-8">
          <Link to="/cart" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition duration-200">
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;