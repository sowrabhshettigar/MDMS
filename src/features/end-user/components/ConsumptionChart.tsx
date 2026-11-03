import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  getDailyConsumption,
  getWeeklyConsumption,
  getMonthlyConsumption,
} from "../services/consumption.api";

type Period = "day" | "week" | "month";

export const ConsumptionChart = () => {
  const [period, setPeriod] = useState<Period>("day");
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const loadConsumption = async () => {
      try {
        let res;
        if (period == "day") {
          res = await getDailyConsumption();
        } else if (period == "week") {
          res = await getWeeklyConsumption();
        } else {
          res = await getMonthlyConsumption();
        }

        setChartData(res.data);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    };
    loadConsumption();
  }, [period]);

  return (
    <div className="flex flex-col w-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold">
          Electricity Consumption Overview
        </h2>
        <div className="flex gap-2">
          <button onClick={() => setPeriod("day")}>Day</button>
          <button onClick={() => setPeriod("week")}>Week</button>
          <button onClick={() => setPeriod("month")}>Month</button>
        </div>
      </div>
      <div>
        <LineChart width={600} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={"time"} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="consumption" stroke="#8884d8" />
        </LineChart>
      </div>
    </div>
  );
};
