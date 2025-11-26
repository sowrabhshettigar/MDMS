import React from 'react';

const WelcomeCard = ({ userEmail, currentDate, location, lastGroundTime, dataSource }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-5 mb-5 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Welcome, {userEmail}</h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm">As of {currentDate}</p>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{location}</p>
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          <span className="font-medium">Last Synced at:</span> {lastGroundTime}
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          <span className="font-medium">Data Source:</span> {dataSource}
        </p>
      </div>
    </div>
  );
};

export default WelcomeCard;
