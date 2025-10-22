import React, { useState } from 'react';

const WeeklyRouteSchedule = () => {
  const [activeDay, setActiveDay] = useState('Monday');

  const deliveryRoutes = {
    'Monday': {
      areas: ['Lahore - DHA', 'Lahore - Gulberg', 'Lahore - Model Town', 'Lahore - Cantt'],
      time: '9:00 AM - 5:00 PM',
      status: 'active'
    },
    'Tuesday': {
      areas: ['Islamabad - F- Sector', 'Islamabad - G- Sector', 'Rawalpindi - Saddar'],
      time: '8:00 AM - 4:00 PM',
      status: 'active'
    },
    'Wednesday': {
      areas: ['Karachi - Clifton', 'Karachi - DHA', 'Karachi - Gulshan'],
      time: '10:00 AM - 6:00 PM',
      status: 'active'
    },
    'Thursday': {
      areas: ['Faisalabad - Civil Lines', 'Faisalabad - Peoples Colony', 'Faisalabad - Jaranwala Road'],
      time: '9:00 AM - 5:00 PM',
      status: 'active'
    },
    'Friday': {
      areas: ['Multan - Cantt', 'Multan - Gulgasht', 'Multan - Shah Rukn-e-Alam'],
      time: '9:00 AM - 1:00 PM',
      status: 'limited'
    },
    'Saturday': {
      areas: ['Gujranwala - Civil Lines', 'Gujranwala - Satellite Town', 'Sialkot - Cantt'],
      time: '8:00 AM - 4:00 PM',
      status: 'active'
    },
    'Sunday': {
      areas: ['Emergency Deliveries Only', 'Pre-scheduled Appointments'],
      time: '10:00 AM - 2:00 PM',
      status: 'limited'
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'limited':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Full Service';
      case 'limited':
        return 'Limited Service';
      default:
        return 'No Service';
    }
  };

  const days = Object.keys(deliveryRoutes);
  const currentRoute = deliveryRoutes[activeDay];

  return (
    <div className="py-16 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Weekly Delivery Schedule
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Check our weekly delivery routes and timings across major cities
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeDay === day
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-700 border border-green-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Selected Day Content */}
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 overflow-hidden max-w-4xl mx-auto">
          {/* Day Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-bold">{activeDay}</h3>
                <p className="text-green-100 mt-1">Delivery Schedule</p>
              </div>
              <div className="flex flex-col md:items-end mt-4 md:mt-0">
                <span className="text-lg font-semibold">{currentRoute.time}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold mt-2 ${getStatusColor(currentRoute.status)}`}>
                  {getStatusText(currentRoute.status)}
                </span>
              </div>
            </div>
          </div>

          {/* Areas List */}
          <div className="p-6">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2 text-lg">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              Delivery Areas:
            </h4>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {currentRoute.areas.map((area, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition duration-200"
                >
                  <span className="text-green-500 text-lg">•</span>
                  <span className="text-gray-700">{area}</span>
                </div>
              ))}
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-green-100">
              <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition duration-200 flex items-center justify-center gap-2">
                <span>📦</span>
                Schedule {activeDay} Delivery
              </button>
              <button className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 py-3 rounded-xl font-semibold transition duration-200 flex items-center justify-center gap-2">
                <span>📞</span>
                Call for Urgent Order
              </button>
            </div>
          </div>
        </div>

        {/* Weekly Overview */}
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            <span className="font-semibold">Tip:</span> Click on different days to see delivery schedules for each day of the week
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeeklyRouteSchedule;