import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { ChartDataPoint } from '../types';

interface ConsumptionChartProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  chartData: ChartDataPoint[];
}

const ConsumptionChart = ({ activeTab, onTabChange, chartData }: ConsumptionChartProps) => {
  const tabs = ['Day', 'Week', 'Month'];

  const getXAxisKey = () => (activeTab === 'Day' ? 'time' : activeTab === 'Week' ? 'day' : 'week');
  const getXAxisLabel = () => (activeTab === 'Day' ? 'Time' : activeTab === 'Week' ? 'Day' : 'Week');

  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 shadow-sm transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
        <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Consumption Overview</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Monitor your energy usage patterns over time</p>
        </div>
        
        <div className="flex bg-gray-100 dark:bg-dark-card rounded-xl p-1 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
              onClick={() => onTabChange(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorConsumption" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-gray-100 dark:stroke-gray-800" />
            <XAxis 
                dataKey={getXAxisKey()} 
                tick={{ fill: '#9ca3af', fontSize: 12 }} 
                axisLine={false}
                tickLine={false}
                tickMargin={15}
            />
            <YAxis
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={15}
              label={{
                value: 'kWh',
                angle: -90,
                position: 'insideLeft',
                offset: 10,
                style: { textAnchor: 'middle', fill: '#9ca3af', fontSize: 12 },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                padding: '12px'
              }}
              labelStyle={{ color: '#374151', fontWeight: 600, marginBottom: '4px' }}
              itemStyle={{ color: '#10b981', fontWeight: 500 }}
              cursor={{ stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4 4' }}
              formatter={(value) => [`${value} kWh`, 'Consumption']}
            />
            <Area
              type="monotone"
              dataKey="consumption"
              stroke="#10b981"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorConsumption)"
              activeDot={{ r: 6, strokeWidth: 0, fill: '#059669' }}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConsumptionChart;
