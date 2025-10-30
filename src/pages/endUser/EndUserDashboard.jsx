import React from 'react';
import { useAuthStore } from '../../contexts/AuthContext';

const EndUserDashboard = () => {
  const { user } = useAuthStore();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-2xl font-bold mb-2">Welcome, {user?.email || 'User'}</h2>
        <p className="text-gray-600 mb-1">As of {new Date().toLocaleDateString()}</p>
        <p className="text-gray-600 mb-4">Zone: Bangalore North</p>

        <div className="bg-blue-50 p-3 rounded border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Last synced at 10:45 AM</strong>
            <br />
            Data Source: Smart Meter #1023
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">256 kWh</div>
          <div className="text-lg text-gray-800 font-medium mb-1">Current Consumption</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">₹1,230</div>
          <div className="text-lg text-gray-800 font-medium mb-1">This Month's Bill</div>
          <div className="text-sm text-gray-500">Due on 12 Oct</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">₹120</div>
          <div className="text-lg text-gray-800 font-medium mb-1">Outstanding Balance</div>
          <div className="text-sm text-gray-500">Pending</div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="flex items-center text-green-600">
          <span className="text-xl mr-2">✓</span>
          <span className="text-lg font-medium">Paid ₹1,200 on 10 Sep</span>
        </div>
        <p className="text-sm text-gray-500 mt-1 ml-7">Last Payment</p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Consumption Chart */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Electricity Consumption Overview</h3>

          {/* Time Period Tabs */}
          <div className="flex space-x-2 mb-6">
            {['Day', 'Week', 'Month'].map((period) => (
              <button key={period} className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200">
                {period}
              </button>
            ))}
          </div>

          {/* Chart Placeholder */}
          <div className="h-64 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
            <p className="text-gray-500 text-lg">Consumption Chart</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-4">
            {['Pay Bill', 'View Bill History', '↓ View Detailed Usage', 'Manage Notifications'].map((action, index) => (
              <button
                key={index}
                className="p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-left font-medium"
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EndUserDashboard;
