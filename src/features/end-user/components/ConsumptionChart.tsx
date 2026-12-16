import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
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
    <div className="flex h-full min-h-0 w-full flex-1 flex-col">
      <div className="mb-2 flex shrink-0 items-center justify-between">
        <h2 className="text-sm font-bold text-dark sm:text-base">
          Electricity Consumption Overview
        </h2>
        <div className="flex gap-2">
          {(["day", "week", "month"] as const).map((value) => (
            <button
              key={value}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                period === value
                  ? "bg-primary text-white"
                  : "text-primary hover:bg-accent/20"
              }`}
              onClick={() => setPeriod(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-[260px] w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="#98BF0A" strokeDasharray="3 3" />
            <XAxis dataKey={"time"} stroke="#558C03" />
            <YAxis stroke="#558C03" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="consumption"
              stroke="#265902"
              strokeWidth={3}
              dot={{ fill: "#558C03" }}
              activeDot={{ fill: "#98BF0A", stroke: "#265902", r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
