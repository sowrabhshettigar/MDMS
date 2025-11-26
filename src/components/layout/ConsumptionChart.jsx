import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ConsumptionChart = ({ activeTab, onTabChange, chartData }) => {
  const tabs = ['Day', 'Week', 'Month'];

  const generateChartData = (period) => {
    switch (period) {
      case 'Day':
        return [
          { time: '00:00', consumption: 8 },
          { time: '04:00', consumption: 6 },
          { time: '08:00', consumption: 12 },
          { time: '12:00', consumption: 18 },
          { time: '16:00', consumption: 15 },
          { time: '20:00', consumption: 10 },
          { time: '24:00', consumption: 7 },
        ];
      case 'Week':
        return [
          { day: 'Mon', consumption: 45 },
          { day: 'Tue', consumption: 52 },
          { day: 'Wed', consumption: 48 },
          { day: 'Thu', consumption: 55 },
          { day: 'Fri', consumption: 60 },
          { day: 'Sat', consumption: 65 },
          { day: 'Sun', consumption: 50 },
        ];
      case 'Month':
        return [
          { week: 'Week 1', consumption: 280 },
          { week: 'Week 2', consumption: 320 },
          { week: 'Week 3', consumption: 300 },
          { week: 'Week 4', consumption: 350 },
        ];
      default:
        return [];
    }
  };

  const data = chartData || generateChartData(activeTab);

  const getXAxisKey = () => {
    switch (activeTab) {
      case 'Day':
        return 'time';
      case 'Week':
        return 'day';
      case 'Month':
        return 'week';
      default:
        return 'time';
    }
  };

  const getXAxisLabel = () => {
    switch (activeTab) {
      case 'Day':
        return 'Time';
      case 'Week':
        return 'Day';
      case 'Month':
        return 'Week';
      default:
        return 'Time';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-5 mb-5 shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-5 gap-3">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Electricity Consumption Overview</h3>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
              }`}
              onClick={() => onTabChange(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" stroke="#9CA3AF" />
            <XAxis dataKey={getXAxisKey()} tick={{ fill: '#6B7280' }} axisLine={{ stroke: '#E5E7EB' }} />
            <YAxis
              tick={{ fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{
                value: 'Consumption (kWh)',
                angle: -90,
                position: 'insideLeft',
                offset: -10,
                style: { textAnchor: 'middle', fill: '#6B7280' },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg, white)',
                border: '1px solid #E5E7EB',
                borderRadius: '6px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                color: 'var(--tooltip-text, black)',
              }}
              formatter={(value) => [`${value} kWh`, 'Consumption']}
              labelFormatter={(label) => `${getXAxisLabel()}: ${label}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="consumption"
              stroke="#3B82F6"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              name="Electricity Consumption"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConsumptionChart;
