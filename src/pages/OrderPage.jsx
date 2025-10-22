import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiShoppingBag } from 'react-icons/fi';
import { HiOutlineDownload, HiOutlineX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  // Load orders from localStorage when component mounts
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('alliedSaltOrders')) || [];
    // Sort orders by date (newest first)
    savedOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    setOrders(savedOrders);
  }, []);

  // Filtered orders based on status
  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => filterStatus === 'active' 
        ? order.status !== 'delivered' 
        : order.status === filterStatus);

  // Function to get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'ordered': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-purple-100 text-purple-800';
      case 'packed': return 'bg-yellow-100 text-yellow-800';
      case 'shipped': return 'bg-orange-100 text-orange-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Function to get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'ordered': return <FiShoppingBag className="mr-2" />;
      case 'confirmed': return <FiCheckCircle className="mr-2" />;
      case 'packed': return <FiPackage className="mr-2" />;
      case 'shipped': return <FiTruck className="mr-2" />;
      case 'delivered': return <FiCheckCircle className="mr-2" />;
      case 'cancelled': return <HiOutlineX className="mr-2" />;
      default: return <FiClock className="mr-2" />;
    }
  };

  // Function to get status text
  const getStatusText = (status) => {
    switch (status) {
      case 'ordered': return 'Order Placed';
      case 'confirmed': return 'Confirmed';
      case 'packed': return 'Packed';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  // Function to get payment method text
  const getPaymentMethodText = (method) => {
    switch (method) {
      case 'easypaisa': return 'EasyPaisa';
      case 'jazzcash': return 'JazzCash';
      case 'bank': return 'Bank Transfer';
      case 'cod': return 'Cash on Delivery';
      default: return method;
    }
  };

  // Function to cancel an order
  const handleCancelOrder = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      const updatedOrders = orders.map(order => 
        order.orderNumber === orderId 
          ? { ...order, status: 'cancelled' } 
          : order
      );
      
      setOrders(updatedOrders);
      localStorage.setItem('alliedSaltOrders', JSON.stringify(updatedOrders));
    }
  };

  // Function to download invoice
  const handleDownloadInvoice = (order) => {
    alert(`Invoice for Order #${order.orderNumber} will be downloaded soon.`);
    // In a real app, this would generate and download an invoice PDF
  };

  // Order Card Component
  const OrderCard = ({ order }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-green-100 p-6 mb-6 hover:shadow-xl transition-shadow duration-300"
    >
      {/* Order Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Order #{order.orderNumber}</h3>
          <p className="text-gray-600 text-sm">
            {new Date(order.date).toLocaleDateString('en-PK', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center ${getStatusColor(order.status)}`}>
            {getStatusIcon(order.status)}
            {getStatusText(order.status)}
          </span>
          <span className="text-lg font-bold text-green-600">Rs {order.total.toLocaleString()}</span>
        </div>
      </div>

      {/* Order Items */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2">Items:</h4>
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-600">{item.quantity} × {item.weight}</p>
              </div>
              <p className="font-semibold text-green-600">Rs {(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="mb-4 p-3 bg-gray-50 rounded-xl">
        <h4 className="font-semibold text-gray-800 mb-1">Payment Method:</h4>
        <p className="text-gray-600">{getPaymentMethodText(order.paymentMethod)}</p>
      </div>

      {/* Customer Info */}
      <div className="mb-4 p-4 bg-gray-50 rounded-xl">
        <h4 className="font-semibold text-gray-800 mb-2">Delivery To:</h4>
        <p className="text-gray-600">{order.customerInfo.name}</p>
        <p className="text-gray-600 text-sm">{order.customerInfo.phone}</p>
        <p className="text-gray-600 text-sm">{order.customerInfo.address}, {order.customerInfo.city}</p>
        {order.customerInfo.instructions && (
          <p className="text-gray-500 text-sm mt-2 italic">"{order.customerInfo.instructions}"</p>
        )}
      </div>

      {/* Order Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
        <button
          onClick={() => setSelectedOrder(order)}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold transition duration-300 flex items-center justify-center"
        >
          <FiTruck className="mr-2" />
          Track Order
        </button>
        <button 
          onClick={() => handleDownloadInvoice(order)}
          className="flex-1 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white py-2 rounded-xl font-semibold transition duration-300 flex items-center justify-center"
        >
          <HiOutlineDownload className="mr-2" />
          Download Invoice
        </button>
        {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <button 
            onClick={() => handleCancelOrder(order.orderNumber)}
            className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white py-2 rounded-xl font-semibold transition duration-300 flex items-center justify-center"
          >
            <HiOutlineX className="mr-2" />
            Cancel Order
          </button>
        )}
      </div>
    </motion.div>
  );

  // Tracking Modal Component
  const OrderTrackingModal = ({ order, onClose }) => {
    if (!order) return null;

    const trackingSteps = [
      { key: 'ordered', label: 'Order Placed', icon: '🛒', description: 'Your order has been placed successfully' },
      { key: 'confirmed', label: 'Confirmed', icon: '✓', description: 'We have confirmed your order' },
      { key: 'packed', label: 'Packed', icon: '📦', description: 'Your items are packed and ready' },
      { key: 'shipped', label: 'Shipped', icon: '🚚', description: 'Your order is out for delivery' },
      { key: 'delivered', label: 'Delivered', icon: '🏠', description: 'Order delivered successfully' }
    ];

    const getStepStatus = (stepKey) => {
      const steps = ['ordered', 'confirmed', 'packed', 'shipped', 'delivered'];
      const currentIndex = steps.indexOf(order.status);
      const stepIndex = steps.indexOf(stepKey);
      
      if (order.status === 'cancelled') {
        return stepIndex === 0 ? 'completed' : 'cancelled';
      }
      
      if (stepIndex < currentIndex) return 'completed';
      if (stepIndex === currentIndex) return 'current';
      return 'upcoming';
    };

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Track Order #{order.orderNumber}</h2>
              <button 
                onClick={onClose} 
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition-colors"
              >
                <HiOutlineX size={24} />
              </button>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="p-6">
            {order.status === 'cancelled' && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <h4 className="font-bold text-red-800 flex items-center">
                  <HiOutlineX className="mr-2" /> Order Cancelled
                </h4>
                <p className="text-red-700 mt-1">This order has been cancelled and will not be processed.</p>
              </div>
            )}
            
            <div className="relative">
              {trackingSteps.map((step, index) => {
                const status = getStepStatus(step.key);
                return (
                  <div key={step.key} className="flex items-start gap-4 mb-8 last:mb-0">
                    {/* Timeline Line */}
                    {index < trackingSteps.length - 1 && (
                      <div className={`absolute left-6 top-12 w-0.5 h-12 ${
                        status === 'completed' ? 'bg-green-500' : 
                        status === 'cancelled' ? 'bg-red-300' : 'bg-gray-300'
                      }`}></div>
                    )}
                    
                    {/* Step Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                      status === 'completed' ? 'bg-green-500 text-white' :
                      status === 'current' ? 'bg-green-100 text-green-600 border-2 border-green-500' :
                      status === 'cancelled' ? 'bg-red-100 text-red-600 border-2 border-red-400' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      <span className="text-lg">{step.icon}</span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      <h3 className={`font-semibold text-lg ${
                        status === 'completed' || status === 'current' ? 'text-gray-800' : 
                        status === 'cancelled' ? 'text-gray-500' : 'text-gray-400'
                      }`}>
                        {step.label}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">{step.description}</p>
                      {status === 'current' && (
                        <p className="text-green-600 text-sm font-semibold mt-1">● Current Status</p>
                      )}
                      {status === 'completed' && step.key === order.status && (
                        <p className="text-green-600 text-sm font-semibold mt-1">
                          {new Date(order.statusUpdates?.[step.key] || order.date).toLocaleString('en-PK')}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Estimated Delivery */}
            {order.status !== 'cancelled' && (
              <div className="bg-blue-50 rounded-xl p-4 mt-6">
                <h4 className="font-bold text-blue-800 mb-2">Estimated Delivery</h4>
                <p className="text-blue-700">
                  {order.status === 'delivered' 
                    ? 'Your order has been delivered successfully!'
                    : 'Your order will be delivered within 3-5 business days from the order date.'
                  }
                </p>
                {order.status !== 'delivered' && (
                  <div className="mt-2 h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full" 
                      style={{ 
                        width: `${order.status === 'ordered' ? 20 : 
                              order.status === 'confirmed' ? 40 : 
                              order.status === 'packed' ? 60 :
                              order.status === 'shipped' ? 80 : 100}%` 
                      }}
                    ></div>
                  </div>
                )}
              </div>
            )}

            {/* Support Contact */}
            <div className="mt-6 bg-yellow-50 rounded-xl p-4">
              <h4 className="font-bold text-yellow-800 mb-2">Need Help?</h4>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span>📞</span>
                  <span>+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>💬</span>
                  <span>+92 300 1234567 (WhatsApp)</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span>📧</span>
                  <span>support@alliedsalt.com</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Modal Footer */}
          <div className="p-6 border-t border-gray-200">
            <div className="flex justify-end gap-3">
              <button
                onClick={() => handleDownloadInvoice(order)}
                className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-4 py-2 rounded-xl font-semibold transition duration-300 flex items-center"
              >
                <HiOutlineDownload className="mr-2" />
                Invoice
              </button>
              <button
                onClick={onClose}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-semibold transition duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Orders</h1>
          <p className="text-gray-600 text-lg">Track and manage all your salt orders</p>
          
          {/* Order Filters */}
          {orders.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              <button 
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filterStatus === 'all' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-green-50'
                }`}
              >
                All Orders
              </button>
              <button 
                onClick={() => setFilterStatus('active')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filterStatus === 'active' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-blue-50'
                }`}
              >
                Active Orders
              </button>
              <button 
                onClick={() => setFilterStatus('delivered')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filterStatus === 'delivered' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-green-50'
                }`}
              >
                Delivered
              </button>
              <button 
                onClick={() => setFilterStatus('cancelled')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filterStatus === 'cancelled' 
                    ? 'bg-red-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-red-50'
                }`}
              >
                Cancelled
              </button>
            </div>
          )}
        </div>

        {/* Orders List */}
        <div>
          <AnimatePresence>
            {filteredOrders.length > 0 ? (
              filteredOrders.map(order => (
                <OrderCard key={order.orderNumber} order={order} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {orders.length === 0 
                    ? "No Orders Yet" 
                    : `No ${filterStatus !== 'all' ? filterStatus : ''} orders found`}
                </h3>
                <p className="text-gray-600 mb-8">
                  {orders.length === 0 
                    ? "You haven't placed any orders yet." 
                    : "Try changing your filter to see different orders."}
                </p>
                <Link 
                  to="/products"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold transition duration-300 inline-block"
                >
                  Start Shopping
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Stats */}
        {orders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center"
            >
              <div className="text-3xl font-bold text-green-600 mb-2">
                {orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length}
              </div>
              <div className="text-gray-600">Active Orders</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center"
            >
              <div className="text-3xl font-bold text-green-600 mb-2">
                {orders.filter(o => o.status === 'delivered').length}
              </div>
              <div className="text-gray-600">Delivered</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 text-center"
            >
              <div className="text-3xl font-bold text-green-600 mb-2">
                Rs {orders.reduce((total, order) => total + order.total, 0).toLocaleString()}
              </div>
              <div className="text-gray-600">Total Spent</div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Order Tracking Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderTrackingModal 
            order={selectedOrder} 
            onClose={() => setSelectedOrder(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderPage;