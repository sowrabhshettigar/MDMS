import React from 'react';

const StatsCard = ({ title, value, subtitle, status, paymentInfo }) => {
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
      case 'pending':
        return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100';
      case 'providing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm border border-gray-200 dark:border-gray-700 flex-1 min-w-[200px] transition-colors duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-600 dark:text-gray-300 text-sm font-normal">{title}</h3>
        {status && <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusStyles(status)}`}>{status}</span>}
      </div>
      {value && <div className="text-2xl font-bold text-gray-800 dark:text-white mb-1">{value}</div>}
      {subtitle && <div className="text-gray-600 dark:text-gray-400 text-sm mb-2">{subtitle}</div>}
      {paymentInfo && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          {paymentInfo.paid && (
            <div className="text-green-600 dark:text-green-400 font-medium text-sm">✓ {paymentInfo.paid}</div>
          )}
          {paymentInfo.date && <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">{paymentInfo.date}</div>}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
