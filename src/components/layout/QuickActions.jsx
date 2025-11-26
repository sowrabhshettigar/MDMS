import React from 'react';

const QuickActions = ({ actions }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-5">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <button
            key={index}
            className="flex flex-col items-center p-5 
              bg-gray-50 dark:bg-gray-700 
              border-2 border-gray-200 dark:border-gray-600 
              rounded-lg cursor-pointer 
              transition-all duration-200 
              hover:bg-blue-500 hover:text-white hover:border-blue-500 
              hover:transform hover:-translate-y-1"
          >
            {action.icon && <span className="text-2xl mb-2">{action.icon}</span>}
            <span className="text-sm font-medium text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
